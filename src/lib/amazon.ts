export const AMAZON_TAG_US = "garajelisto-20";
export const AMAZON_TAG_ES = "garajelisto-21";

export type AmazonStoreRegion = "US" | "ES";

export type AmazonCategoryType =
  | "jump-starter"
  | "tire-inflator"
  | "dash-cam"
  | "obd2-scanner"
  | "battery-charger"
  | "garage-tool";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  categoryType: AmazonCategoryType;
  specs?: {
    power: string;
    compatibility: string;
    protection: string;
    portability: string;
  };
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
}

/**
 * Genera el enlace oficial de afiliado Amazon según la región:
 * - EE. UU. / Latinoamérica / Global (US - Predeterminado): amazon.com con tag=garajelisto-20
 * - España / Europa (ES): amazon.es con tag=garajelisto-21
 */
export function buildAmazonUrl(
  product: AmazonProductRecommendation,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    const q = encodeURIComponent(product.queryES);
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }

  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  const q = encodeURIComponent(product.queryUS);
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

/**
 * Detecta automáticamente la región del visitante.
 * Por defecto prioriza Amazon Estados Unidos ("US") y activa "ES" si navega desde España/Europa.
 */
export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US";
  }
  try {
    const saved = window.localStorage.getItem("gl_amazon_region");
    if (saved === "US" || saved === "ES") return saved;
  } catch {
    // ignore
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      tz.startsWith("Europe/") ||
      lang === "es-es"
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const CATALOG: Record<string, AmazonProductRecommendation> = {
  NOCO_GB40: {
    id: "noco-boost-plus-gb40",
    badge: "🏆 #1 Más Vendido Amazon US · 1000A UltraSafe",
    title: "NOCO Boost Plus GB40 — Arrancador de Batería de Litio Portátil 1000A 12V (Gasolina 6.0L / Diésel 3.0L)",
    subtitle:
      "El arrancador de batería portátil más vendido y fiable en Amazon Estados Unidos: 1000 amperios pico, pinzas UltraSafe a prueba de chispas y polaridad inversa, carcasa IP65 y linterna LED de 100 lúmenes.",
    features: [
      "Arranca motores de gasolina de hasta 6.0 litros y motores diésel de hasta 3.0 litros (hasta 20 arranques con una sola carga)",
      "Tecnología patentada UltraSafe: cero chispas al conectar y bloqueo automático si inviertes los bornes por error",
      "Funciona como Powerbank USB para tu celular y linterna LED de emergencia con 7 modos (incluyendo SOS y estroboscópico)",
    ],
    categoryType: "jump-starter",
    specs: {
      power: "1000A Pico (24 Wh)",
      compatibility: "Gas 6.0L / Diésel 3.0L",
      protection: "UltraSafe IP65",
      portability: "1.1 kg (Guantera)",
    },
    queryUS: "NOCO Boost Plus GB40 1000A UltraSafe Car Battery Jump Starter",
    queryES: "NOCO Boost Plus GB40 Arrancador de Bateria 1000A 12V",
    ctaLabel: "Ver Precio y Oferta de NOCO Boost GB40 en Amazon",
  },
  NOCO_GB70: {
    id: "noco-boost-hd-gb70",
    badge: "🛻 Mejor para Pickups, SUVs V8 y Diésel · 2000A",
    title: "NOCO Boost HD GB70 — Arrancador de Batería Heavy-Duty 2000A 12V (Gasolina 8.0L / Diésel 6.0L)",
    subtitle:
      "Potencia industrial de 2000 amperios para camionetas Pickup (Ford F-150, Chevy Silverado, RAM), SUVs grandes y motores diésel de hasta 6.0 litros.",
    features: [
      "2000A de corriente pico con cables de cobre de alto calibre y pinzas HD reforzadas para bornes grandes",
      "Incluye puerto de salida de 12V (15A) para alimentar compresores e infladores de neumáticos pesados",
      "Linterna de trabajo de 400 lúmenes, protección UltraSafe y hasta 40 arranques por carga",
    ],
    categoryType: "jump-starter",
    specs: {
      power: "2000A Pico (56 Wh)",
      compatibility: "Gas 8.0L / Diésel 6.0L",
      protection: "UltraSafe + Salida 12V",
      portability: "2.2 kg Heavy-Duty",
    },
    queryUS: "NOCO Boost HD GB70 2000A UltraSafe Car Battery Jump Starter",
    queryES: "NOCO Boost HD GB70 Arrancador Bateria 2000A 12V",
    ctaLabel: "Ver NOCO Boost HD GB70 (2000A) en Amazon",
  },
  NOCO_GBX45: {
    id: "noco-boost-x-gbx45",
    badge: "⚡ Nueva Generación USB-C 60W · 1250A Extreme",
    title: "NOCO Boost X GBX45 — Arrancador de Batería 1250A con Carga Rápida USB-C Power Delivery 60W",
    subtitle:
      "Serie Extreme de NOCO con un 25% más de potencia de arranque y puerto bidireccional USB-C de 60W: con solo 5 minutos de carga ya tienes energía para arrancar tu auto.",
    features: [
      "1250 amperios para motores de gasolina de hasta 6.5 litros y diésel de hasta 4.0 litros",
      "Entrada y salida USB-C Power Delivery de 60W: recarga completa en 48 minutos y carga laptops o tablets",
      "Tecnología UltraSafe 2.0 con gestión térmica mejorada y temporizador automático de 60 segundos",
    ],
    categoryType: "jump-starter",
    specs: {
      power: "1250A Extreme (31 Wh)",
      compatibility: "Gas 6.5L / Diésel 4.0L",
      protection: "UltraSafe 2.0 + USB-C 60W",
      portability: "0.98 kg Compacto",
    },
    queryUS: "NOCO Boost X GBX45 1250A USB-C UltraSafe Jump Starter",
    queryES: "NOCO Boost X GBX45 1250A Arrancador Bateria USB-C",
    ctaLabel: "Ver NOCO Boost X GBX45 (USB-C) en Amazon",
  },
  GOOLOO_GP4000: {
    id: "gooloo-gp4000",
    badge: "💰 Mejor Calidad-Precio 4000A · Todo Motor Gas/Diésel",
    title: "GOOLOO GP4000 — Arrancador de Batería Portátil SuperSafe 4000A (Todos los Gasolina y Diésel hasta 10.0L)",
    subtitle:
      "La mejor relación amperios-precio en Amazon Estados Unidos: 4000A pico y batería de 99.2 Wh (26800 mAh) capaz de arrancar desde un sedán hasta un motor diésel de 10.0 litros.",
    features: [
      "4000 amperios pico con botón BOOST dedicado para despertar baterías muertas a 0 voltios en invierno",
      "Batería de 99.2 Wh (apta para cabina de avión <100 Wh) con puerto USB-C 15W, doble USB Quick Charge y salida 15V/10A",
      "10 protecciones integradas SuperSafe contra chispas, cortocircuito, sobrecorriente y polaridad inversa",
    ],
    categoryType: "jump-starter",
    specs: {
      power: "4000A Pico (99.2 Wh)",
      compatibility: "Todo Gas / Diésel 10.0L",
      protection: "SuperSafe 10-en-1 + Boost",
      portability: "1.08 kg + Estuche EVA",
    },
    queryUS: "GOOLOO GP4000 Jump Starter 4000A Peak Car Battery Starter",
    queryES: "GOOLOO GP4000 Arrancador de Coches 4000A 12V",
    ctaLabel: "Ver GOOLOO GP4000 (4000A) en Amazon",
  },
  AVAPOW_A68_6000A: {
    id: "avapow-a68-6000a",
    badge: "🔋 Máxima Capacidad 6000A · Pantalla Digital 0-100%",
    title: "AVAPOW A68 6000A — Arrancador de Batería Portátil de Alta Capacidad (118.4 Wh) con Pantalla LCD",
    subtitle:
      "Potencia extrema de 6000A pico con pantalla digital que muestra el porcentaje exacto de carga para no llevarte sorpresas en carretera.",
    features: [
      "Arranca motores de gasolina de cualquier cilindrada y motores diésel de hasta 12.0 litros hasta 60 veces por carga",
      "Pantalla LCD clara con porcentaje exacto de batería y estado de salida de los puertos USB QC 3.0",
      "Incluye estuche rígido resistente al agua, pinzas inteligentes con indicador sonoro y linterna LED de 3 modos",
    ],
    categoryType: "jump-starter",
    specs: {
      power: "6000A Pico (118.4 Wh)",
      compatibility: "Todo Gas / Diésel 12.0L",
      protection: "8 Protecciones + LCD %",
      portability: "1.25 kg + Maletín",
    },
    queryUS: "AVAPOW 6000A Car Battery Jump Starter A68",
    queryES: "AVAPOW 6000A Arrancador de Bateria Coche Portatil",
    ctaLabel: "Ver AVAPOW A68 (6000A) en Amazon",
  },
  FANTTIK_X8_APEX: {
    id: "fanttik-x8-apex",
    badge: "🛞 #1 Inflador Portátil Inalámbrico · 150 PSI Auto-Stop",
    title: "Fanttik X8 Apex Tire Inflator — Compresor de Aire Portátil Inalámbrico 150 PSI con Pantalla LCD Dual",
    subtitle:
      "El inflador inalámbrico favorito de los conductores en Amazon US: infla un neumático de 28 a 33 PSI en solo 56 segundos y se apaga automáticamente al alcanzar la presión marcada.",
    features: [
      "Pantalla digital dual de alto brillo que muestra a la vez la presión real del neumático y el PSI objetivo con precisión de ±1 PSI",
      "Batería interna de alta descarga que infla 4 neumáticos de 0 a 35 PSI con una sola carga sin necesidad de cables",
      "Manguera con conector rápido anticongelante y 4 modos preajustados (Auto, Moto, Bicicleta y Balón) + función Powerbank y linterna",
    ],
    categoryType: "tire-inflator",
    specs: {
      power: "150 PSI · 56 s (28→33 PSI)",
      compatibility: "Sedán, SUV, Moto, Bici",
      protection: "Auto-Stop Digital ±1 PSI",
      portability: "610 g Inalámbrico USB-C",
    },
    queryUS: "Fanttik X8 Apex Tire Inflator Portable Air Compressor",
    queryES: "Fanttik X8 Apex Inflador de Neumaticos Portatil 150 PSI",
    ctaLabel: "Ver Inflador Fanttik X8 Apex en Amazon",
  },
  VIAIR_88P: {
    id: "viair-88p",
    badge: "🏔️ Mejor Compresor Heavy-Duty SUV & 4x4 · Pinzas 12V",
    title: "VIAIR 88P Portable Air Compressor — Compresor Metálico 12V de Alto Caudal para Pickups, SUVs y Neumáticos 33”",
    subtitle:
      "Construcción metálica con pinzas caimán que se conectan directo a la batería de 12V para entregar 1.47 CFM (41.6 L/min) sin quemar jamás el fusible del encendedor.",
    features: [
      "Caudal real de 1.47 CFM y hasta 120 PSI capaz de inflar neumáticos todoterreno de hasta 33 pulgadas",
      "Ciclo de trabajo continuo de 25 minutos a 30 PSI con cilindro disipador de aluminio y manómetro integrado",
      "Cable de alimentación de 3 metros + manguera de aire de 4.8 metros que alcanza las 4 ruedas de cualquier Pickup",
    ],
    categoryType: "tire-inflator",
    specs: {
      power: "120 PSI · 1.47 CFM (41.6 L/m)",
      compatibility: "SUV, Pickup, 4x4 hasta 33”",
      protection: "Pinzas Directas Batería 12V",
      portability: "2.15 kg Chasis Acero/Alu",
    },
    queryUS: "VIAIR 88P Portable Air Compressor 12V Heavy Duty",
    queryES: "VIAIR 88P Compresor de Aire Portatil 12V",
    ctaLabel: "Ver Compresor VIAIR 88P en Amazon",
  },
  ASTROAI_INFLATOR: {
    id: "astroai-tire-inflator",
    badge: "💵 Mejor Inflador Económico precio variable en Amazon · 54.000+ Reseñas",
    title: "AstroAI Portable Tire Inflator — Compresor de Aire Digital 150 PSI con Apagado Automático y Luz LED",
    subtitle:
      "La compra inteligente y económica para llevar siempre en el maletero: se enchufa a la toma de 12V del auto, marcas los PSI de tu puerta y corta solo al terminar.",
    features: [
      "Pantalla digital retroiluminada en PSI, BAR y kPa con parada automática programable para no sobreinflar nunca",
      "Cable de 12V de 3 metros que llega cómodamente a las 4 ruedas de cualquier sedán o crossover",
      "Incluye boquillas adaptadoras para bicicletas, colchonetas y balones deportivos + fusible de repuesto",
    ],
    categoryType: "tire-inflator",
    specs: {
      power: "150 PSI · 35 L/min",
      compatibility: "Autos, Crossovers y SUVs",
      protection: "Apagado Automático PSI",
      portability: "0.85 kg Cable 12V 3m",
    },
    queryUS: "AstroAI Tire Inflator Portable Air Compressor 12V Digital",
    queryES: "AstroAI Compresor de Aire Portatil 12V Digital",
    ctaLabel: "Ver Inflador AstroAI Digital en Amazon",
  },
  XIAOMI_COMPRESSOR_2: {
    id: "xiaomi-air-compressor-2",
    badge: "ポケット Ultra-Compacto de Guantera · 6 Modos + USB-C",
    title: "Xiaomi Portable Electric Air Compressor 2 — Inflador Digital Inalámbrico 150 PSI de Bolsillo",
    subtitle:
      "Un 25% más rápido que la primera generación con solo 490 gramos de peso, cabezal de acople rápido e iluminación LED mejorada.",
    features: [
      "Tamaño mini que cabe en el bolsillo de la puerta o guantera del auto y en cualquier mochila",
      "6 modos preconfigurados con presión inteligente y puerto de carga universal USB-C",
      "Ideal para mantener la presión mensual del auto y para motocicletas, scooters y bicicletas de ruta",
    ],
    categoryType: "tire-inflator",
    specs: {
      power: "150 PSI · +25% Velocidad",
      compatibility: "Auto, Moto, Bici, Scooter",
      protection: "Auto-Stop ±1 PSI",
      portability: "490 g Tamaño Bolsillo",
    },
    queryUS: "Xiaomi Portable Electric Air Compressor 2 Tire Inflator",
    queryES: "Xiaomi Portable Electric Air Compressor 2 Inflador",
    ctaLabel: "Ver Xiaomi Air Compressor 2 en Amazon",
  },
  VIOFO_A229_PLUS: {
    id: "viofo-a229-plus",
    badge: "📹 #1 Dash Cam Visión Nocturna · Doble Sony STARVIS 2",
    title: "VIOFO A229 Plus 2CH — Cámara Dash Cam Frontal y Trasera 2K+2K HDR con Sensores Duales Sony STARVIS 2 y Supercondensador",
    subtitle:
      "La reina de la nitidez nocturna: incorpora el nuevo sensor Sony STARVIS 2 IMX675 tanto en la cámara delantera como en la trasera para leer matrículas de noche sin reflejos.",
    features: [
      "Grabación dual Quad HD 2K (1440P) frontal y 2K (1440P) trasera con HDR de segunda generación",
      "Supercondensador de grado automotriz (sin batería de litio que se hinche) que resiste el sol de verano hasta 70 °C",
      "Wi-Fi ultrarrápido de 5 GHz, GPS de 4 satélites integrado en el soporte, control por voz y Modo Parking 24h (con kit HK4)",
    ],
    categoryType: "dash-cam",
    specs: {
      power: "2K+2K Dual Sony STARVIS 2",
      compatibility: "Universal 12V / Hardwire HK4",
      protection: "Supercondensador Térmico",
      portability: "Diseño Oculto + Wi-Fi 5GHz",
    },
    queryUS: "VIOFO A229 Plus Dash Cam Front and Rear Dual STARVIS 2",
    queryES: "VIOFO A229 Plus Dash Cam Frontal y Trasera Sony STARVIS 2",
    ctaLabel: "Ver VIOFO A229 Plus (STARVIS 2) en Amazon",
  },
  REDTIGER_F7NP: {
    id: "redtiger-f7np",
    badge: "🔥 Superventas 4K Frontal + Trasera · 38.000+ Reseñas",
    title: "REDTIGER F7NP 4K Dash Cam — Cámara de Auto Frontal 4K UHD y Trasera 1080P con Wi-Fi, GPS y MicroSD Incluida",
    subtitle:
      "El paquete completo de Dash Cam 4K más vendido en Amazon Estados Unidos: incluye cámara frontal 4K, cámara trasera impermeable, soporte GPS y tarjeta MicroSD lista para grabar.",
    features: [
      "Resolución 4K Ultra HD frontal (170°) + 1080P trasera (140°) con apertura F1.55 y visión nocturna WDR",
      "Incluye tarjeta MicroSD en la caja, módulo GPS para registrar ruta y velocidad, y conexión Wi-Fi con App iOS/Android",
      "Alimentada por supercondensador resistente a temperaturas extremas (-20 °C a 70 °C) con G-Sensor de bloqueo de colisión",
    ],
    categoryType: "dash-cam",
    specs: {
      power: "4K UHD Frontal + 1080P Trasera",
      compatibility: "Incluye MicroSD + GPS + Wi-Fi",
      protection: "Supercondensador + G-Sensor",
      portability: "Pantalla IPS 3.16”",
    },
    queryUS: "REDTIGER F7NP 4K Dash Cam Front Rear Car Camera WiFi GPS",
    queryES: "REDTIGER F7NP Dash Cam 4K Frontal y Trasera WiFi GPS",
    ctaLabel: "Ver Oferta de REDTIGER F7NP 4K en Amazon",
  },
  VANTRUE_N4_PRO: {
    id: "vantrue-n4-pro",
    badge: "🚕 Mejor 3 Canales (Frontal 4K + Cabina IR + Trasera)",
    title: "VANTRUE N4 Pro 3 Channel 4K Dash Cam — Cámara Triple Sony STARVIS 2 con Visión Infrarroja para Cabina",
    subtitle:
      "Seguridad total en 360 grados para conductores de Uber, Lyft, taxis y familias: graba simultáneamente la carretera en 4K, el interior del auto con LEDs infrarrojos y la parte trasera.",
    features: [
      "Sensor principal Sony STARVIS 2 IMX678 4K + cámara interior 1080P con 4 luces IR invisibles + cámara trasera 1080P HDR",
      "Modo Parking con buffer de detección de movimiento que guarda los 10 segundos previos a cualquier golpe o intento de robo",
      "Supercondensador de alta durabilidad, soporte magnético, comandos de voz, Wi-Fi 5GHz y soporte hasta 512GB MicroSD",
    ],
    categoryType: "dash-cam",
    specs: {
      power: "3 Canales: 4K + 1080P IR + 1080P",
      compatibility: "Autos, SUVs, Uber & Lyft",
      protection: "Supercondensador + Parking 24h",
      portability: "Soporte Magnético + Wi-Fi 5G",
    },
    queryUS: "VANTRUE N4 Pro 3 Channel 4K Dash Cam Sony STARVIS 2",
    queryES: "VANTRUE N4 Pro 3 Canales 4K Dash Cam",
    ctaLabel: "Ver VANTRUE N4 Pro (3 Canales) en Amazon",
  },
  BLUEDRIVER_OBD2: {
    id: "bluedriver-obd2",
    badge: "🔧 #1 Escáner OBD2 Bluetooth Pro · Sin Suscripciones",
    title: "BlueDriver Bluetooth Pro OBDII Scan Tool — Escáner de Diagnóstico Automotriz para iPhone y Android",
    subtitle:
      "Convierte tu teléfono en un escáner de taller profesional: lee y borra códigos Check Engine, frenos ABS, Airbag SRS y transmisión sin pagar cuotas anuales.",
    features: [
      "Base de datos con más de 30 millones de soluciones verificadas que te indican exactamente qué pieza cambiar según tu auto",
      "Diagnóstico avanzado de módulos propietarios (ABS, Airbag, Transmisión) en Ford, GM, Toyota, Honda, Chrysler, BMW y más",
      "Monitoreo de datos en vivo (Live Data), prueba de Smog Check (I/M Readiness) y aplicación 100% gratuita sin suscripción",
    ],
    categoryType: "obd2-scanner",
    specs: {
      power: "Motor + ABS + Airbag + Trans.",
      compatibility: "Todos los Autos 1996+ (iOS/Android)",
      protection: "0 Suscripciones Mensuales",
      portability: "5.6 cm Bluetooth Inalámbrico",
    },
    queryUS: "BlueDriver Bluetooth Pro OBDII Scan Tool for iPhone Android",
    queryES: "BlueDriver Bluetooth Pro OBD2 Escaner Diagnostico Coche",
    ctaLabel: "Ver Escáner BlueDriver Pro OBD2 en Amazon",
  },
  ANCEL_AD310: {
    id: "ancel-ad310",
    badge: "💵 Mejor Escáner OBD2 Económico precio variable en Amazon · En Español",
    title: "ANCEL AD310 Classic Enhanced Universal OBD II Scanner — Lector de Códigos Check Engine en Español",
    subtitle:
      "El escáner con cable más fiable y económico de Amazon: no necesita baterías ni celular, se enchufa bajo el volante y muestra el fallo en español en 5 segundos.",
    features: [
      "Lee y borra códigos de falla del motor (Genéricos P0, P2, P3 y específicos del fabricante P1), apaga la luz MIL Check Engine",
      "Verifica al instante el estado de los monitores de emisiones (I/M Readiness) antes de llevar tu auto a la inspección anual",
      "Pantalla LCD retroiluminada con menú completo en español, lectura de VIN, Freeze Frame y flujo de datos en vivo",
    ],
    categoryType: "obd2-scanner",
    specs: {
      power: "Check Engine + Live Data + I/M",
      compatibility: "Universal OBD2 1996+ (Menú ES)",
      protection: "Sin Baterías (Alimentación OBD2)",
      portability: "Cable Integrado + Pantalla LCD",
    },
    queryUS: "ANCEL AD310 Classic Enhanced Universal OBD II Scanner",
    queryES: "ANCEL AD310 Escaner OBD2 Coche Multimarca en Espanol",
    ctaLabel: "Ver Escáner ANCEL AD310 en Amazon",
  },
  NOCO_GENIUS5: {
    id: "noco-genius5",
    badge: "🔋 #1 Cargador, Mantenedor y Desulfatador 12V/6V (5A)",
    title: "NOCO GENIUS5 (5A) — Cargador Inteligente, Mantenedor y Desulfatador de Baterías 12V y 6V (AGM, Litio, Plomo)",
    subtitle:
      "Imprescindible en tu garaje si tienes un auto que usas poco o con sistema Start-Stop: mantiene la batería al 100% 24/7 sin sobrecargarla y repara placas sulfatadas.",
    features: [
      "Compatible con baterías de 12V y 6V de plomo-ácido, AGM (Start-Stop), EFB, Gel, Ciclo Profundo y Litio (LiFePO4)",
      "Modo de reparación por pulsos de alta frecuencia para recuperar baterías sulfatadas + Modo Force para cargar desde 1 voltio",
      "Sensor térmico integrado que ajusta la curva de carga en invierno y verano automáticamente",
    ],
    categoryType: "battery-charger",
    specs: {
      power: "5 Amperios (Hasta 120 Ah)",
      compatibility: "12V / 6V · AGM, Litio y Plomo",
      protection: "Sensor Térmico + Desulfatador",
      portability: "Instalación Fija o Pinzas",
    },
    queryUS: "NOCO GENIUS5 5A Smart Car Battery Charger Maintainer Desulfator",
    queryES: "NOCO GENIUS5 Cargador Inteligente Bateria Coche 5A 12V",
    ctaLabel: "Ver Cargador NOCO GENIUS5 en Amazon",
  },
  FANTTIK_V8_APEX_VACUUM: {
    id: "fanttik-v8-apex-vacuum",
    badge: "🌪️ #1 Aspiradora y Soplador Brushless · 19000 Pa",
    title: "Fanttik Slim V8 Apex Car Vacuum — Aspiradora Portátil Inalámbrica 4-en-1 de 19000 Pa con Motor Brushless",
    subtitle:
      "Potencia ciclónica de 19.000 Pascales en solo 450 gramos: aspira arena, piedras y pelos de mascota de las alfombrillas y sopla el polvo de las rejillas de aire.",
    features: [
      "Motor sin escobillas (Brushless) de alta velocidad con 2 modos de succión (12.000 Pa Eco / 19.000 Pa Max)",
      "Diseño 4-en-1: aspiradora de interior, soplador de aire comprimido para rieles, inflador de bolsas y bomba de vacío",
      "Vaciado de depósito en un clic sin ensuciarse las manos, filtro HEPA metálico lavable y carga rápida USB-C",
    ],
    categoryType: "garage-tool",
    specs: {
      power: "19.000 Pa Motor Brushless",
      compatibility: "Aspiradora + Soplador 4-en-1",
      protection: "Filtro HEPA Metálico + Textil",
      portability: "450 g Recargable USB-C",
    },
    queryUS: "Fanttik Slim V8 Apex Car Vacuum 19000Pa Cordless Handheld",
    queryES: "Fanttik Slim V8 Apex Aspiradora Coche Potente 19000Pa",
    ctaLabel: "Ver Aspiradora Fanttik Slim V8 Apex en Amazon",
  },
  OTTOCAST_U2_AIR_PRO: {
    id: "ottocast-u2-air-pro",
    badge: "📱 CarPlay Inalámbrico Ultrarrápido · Wi-Fi 5.8 GHz",
    title: "OTTOCAST U2-Air Pro — Adaptador Inalámbrico Apple CarPlay de Baja Latencia",
    subtitle: "Convierte el Apple CarPlay con cable de fábrica en inalámbrico automático en menos de 10 segundos con botón de desconexión rápida.",
    features: [
      "Conexión automática al encender el auto mediante Bluetooth 5.0 y Wi-Fi 5.8 GHz estable",
      "Botón inteligente integrado para cambiar entre teléfonos o reiniciar sin desconectar el cable",
      "Compatible con más de 800 modelos de vehículos con CarPlay cableado de fábrica (2016–2026)",
    ],
    categoryType: "obd2-scanner",
    specs: { power: "USB-A / USB-C 5V", compatibility: "iPhone iOS 10+ · CarPlay OEM", protection: "Actualizaciones OTA", portability: "Ultra compacto" },
    queryUS: "OTTOCAST U2-Air Pro Wireless CarPlay Adapter",
    queryES: "OTTOCAST U2-Air Pro Adaptador CarPlay Inalambrico",
    ctaLabel: "Ver OTTOCAST U2-Air Pro en Amazon",
  },
  MOTOROLA_MA1: {
    id: "motorola-ma1",
    badge: "🤖 Oficial Licenciado Google · Android Auto Inalámbrico",
    title: "Motorola MA1 — Adaptador USB Inalámbrico para Android Auto (Wi-Fi 5 GHz)",
    subtitle: "El adaptador con licencia oficial de Google más fiable para conectar Android Auto sin cables con transmisión directa Wi-Fi 5 GHz.",
    features: [
      "Certificado oficialmente por Google para máxima estabilidad sin cortes de mapas ni audio",
      "Configuración Plug & Play en 30 segundos sobre cualquier puerto USB con Android Auto de fábrica",
      "Incluye almohadilla de gel adhesivo para fijarlo discretamente en la consola",
    ],
    categoryType: "obd2-scanner",
    specs: { power: "USB-A 5V", compatibility: "Android 11+ · Android Auto OEM", protection: "Licencia Oficial Google", portability: "Cable corto integrado" },
    queryUS: "Motorola MA1 Wireless Android Auto Car Adapter",
    queryES: "Motorola MA1 Adaptador Android Auto Inalambrico",
    ctaLabel: "Ver Motorola MA1 en Amazon",
  },
  CARLINKIT_5_2AIR: {
    id: "carlinkit-5-2air",
    badge: "🔄 2-en-1 Dual · CarPlay y Android Auto Inalámbricos",
    title: "Carlinkit 5.0 (2air) — Adaptador Dual Inalámbrico para Apple CarPlay y Android Auto",
    subtitle: "Ideal para familias que comparten el auto entre iPhone y Android: protocolo nativo sin emulación y puerto USB-C passthrough.",
    features: [
      "Soporta Apple CarPlay inalámbrico y Android Auto inalámbrico en un solo dispositivo",
      "Conexión Wi-Fi 5.8 GHz de baja latencia con soporte de botones del volante y Siri/Assistant",
      "Permite actualizaciones de firmware y ajuste de DPI desde el navegador del celular",
    ],
    categoryType: "obd2-scanner",
    specs: { power: "USB-C / USB-A", compatibility: "iPhone & Android Auto OEM", protection: "Control Térmico", portability: "Compacto 7.6 cm" },
    queryUS: "Carlinkit 5.0 2air Wireless CarPlay Android Auto Adapter",
    queryES: "Carlinkit 5.0 2air Adaptador CarPlay Android Auto",
    ctaLabel: "Ver Carlinkit 5.0 en Amazon",
  },
  BESTEK_300W_INVERTER: {
    id: "bestek-300w-inverter",
    badge: "⚡ #1 Inversor Compacto 12V a 110V · 2 Tomas AC",
    title: "BESTEK 300W Power Inverter — Convertidor de Corriente 12V DC a 110V AC con Doble USB",
    subtitle: "Alimenta laptops, cámaras, drones y pequeños cargadores en carretera desde la toma de 12V o con protección de fusible reemplazable.",
    features: [
      "300W continuos (700W pico) con 2 enchufes americanos 110V AC y puertos USB de carga rápida",
      "Carcasa de aleación de aluminio con ventilador silencioso inteligente y fusible externo de 40A",
      "Protección múltiple contra sobrecarga, cortocircuito, subtensión y sobrecalentamiento",
    ],
    categoryType: "battery-charger",
    specs: { power: "300W Continuos / 700W Pico", compatibility: "12V Encendedor · 110V AC", protection: "Fusible 40A + Aluminio", portability: "Tamaño palma de mano" },
    queryUS: "BESTEK 300W Power Inverter DC 12V to 110V AC Car",
    queryES: "BESTEK 300W Inversor Corriente Coche 12V a 220V",
    ctaLabel: "Ver Inversor BESTEK 300W en Amazon",
  },
  AUXITO_H11_LED: {
    id: "auxito-h11-led",
    badge: "💡 Diseño 1:1 Halógeno · Sin Deslumbrar",
    title: "AUXITO H11 / H8 / H9 LED — Kit de Bombillas Mini 6500K Plug & Play CANBUS",
    subtitle: "Tamaño idéntico a la bombilla halógena original para caber bajo cualquier tapa guardapolvo con patrón de corte nítido.",
    features: [
      "Chips CSP alineados 1:1 al filamento halógeno para evitar deslumbrar al tráfico contrario",
      "Diseño sin ventilador con cuerpo de aluminio de aviación (silencioso y sin fallos mecánicos)",
      "Compatible con el 99% de sistemas CANBUS sin parpadeos ni errores en el tablero",
    ],
    categoryType: "garage-tool",
    specs: { power: "60W Par · 6500K Blanco", compatibility: "H11 / H8 / H9", protection: "IP67 Impermeable", portability: "Instalación 5 min" },
    queryUS: "AUXITO H11 LED Headlight Bulbs Mini Size Wireless",
    queryES: "AUXITO H11 Bombillas LED Coche Mini 6500K",
    ctaLabel: "Ver Bombillas AUXITO H11 en Amazon",
  },
  SEALIGHT_S2_9005: {
    id: "sealight-s2-9005",
    badge: "🔦 #1 Superventas Amazon · Luz Larga 9005/HB3",
    title: "SEALIGHT S2 9005 (HB3) LED — Bombillas de Largo Alcance con Tubo de Cobre",
    subtitle: "Iluminación de largo alcance hasta 1600 pies con disipación térmica por tubo de cobre y anillo ajustable 360°.",
    features: [
      "Anillo de bloqueo ajustable 360° para orientar los chips a las 3 y 9 en punto con facilidad",
      "Disipador de cobre + ventilador silencioso de 12,000 RPM para >50,000 horas de vida útil",
      "Encendido instantáneo de 0.1 segundos ideal para luces altas y carretera nocturna",
    ],
    categoryType: "garage-tool",
    specs: { power: "6500K Blanco Frío", compatibility: "9005 / HB3", protection: "IP68 + CANBUS Ready", portability: "Plug & Play" },
    queryUS: "SEALIGHT S2 9005 HB3 LED Headlight Bulbs",
    queryES: "SEALIGHT 9005 HB3 Bombillas LED Coche",
    ctaLabel: "Ver SEALIGHT S2 9005 en Amazon",
  },
  CERAKOTE_HEADLIGHT_KIT: {
    id: "cerakote-headlight-kit",
    badge: "✨ #1 Restaurador de Faros · Sellador Cerámico UV",
    title: "CERAKOTE Ceramic Headlight Restoration Kit — Restaurador de Faros sin Taladro",
    subtitle: "Elimina lo opaco y amarillento en 30 minutos y sella el policarbonato con recubrimiento cerámico UV garantizado de por vida.",
    features: [
      "No requiere taladro ni herramientas eléctricas: todo incluido en 3 pasos manuales",
      "Toallitas cerámicas verdaderas que protegen contra los rayos UV para que no vuelvan a ponerse amarillos",
      "Mejora drásticamente la proyección de luz nocturna y la estética frontal del auto",
    ],
    categoryType: "garage-tool",
    specs: { power: "3 Pasos Manuales", compatibility: "2 Faros Completos", protection: "Capa Cerámica UV Permanente", portability: "Kit compacto" },
    queryUS: "CERAKOTE Ceramic Headlight Restoration Kit",
    queryES: "CERAKOTE Kit Restaurador Faros Ceramico",
    ctaLabel: "Ver Kit CERAKOTE en Amazon",
  },
  SUN_JOE_SPX3000: {
    id: "sun-joe-spx3000",
    badge: "💦 Hidrolavadora #1 Hogar · 2030 PSI / 1.76 GPM",
    title: "Sun Joe SPX3000 — Hidrolavadora Eléctrica Compacta para Lavar Autos y Detailing",
    subtitle: "Equilibrio seguro entre caudal (1.76 GPM) y presión para generar espuma densa con Foam Cannon sin dañar la pintura.",
    features: [
      "Motor de 1800W con sistema TSS (Total Stop System) que apaga la bomba al soltar el gatillo",
      "Incluye 5 boquillas de conexión rápida (40° blanca segura para pintura de auto)",
      "Compatible directo con cañones de espuma M22 estándar de detailing",
    ],
    categoryType: "garage-tool",
    specs: { power: "2030 PSI Máx · 1.76 GPM", compatibility: "Boquilla 40° + M22", protection: "Apagado Automático TSS", portability: "Ruedas + Manguera 20 ft" },
    queryUS: "Sun Joe SPX3000 Electric Pressure Washer",
    queryES: "Hidrolavadora Electrica Coche 1800W 140 Bar",
    ctaLabel: "Ver Sun Joe SPX3000 en Amazon",
  },
  CHEMICAL_GUYS_TORQ_FOAM: {
    id: "chemical-guys-torq-foam",
    badge: "🫧 Espuma Densa Sin Rayones · Boquilla Latón",
    title: "Chemical Guys TORQ Snow Foam Cannon — Cañón de Espuma Profesional con Botella 32 oz",
    subtitle: "Cubre tu auto con una capa gruesa de espuma lubricante para desprender tierra y arena antes de tocar la pintura.",
    features: [
      "Cuerpo de latón macizo resistente a químicos con regulador superior de mezcla aire/jabón",
      "Boquilla ajustable de abanico horizontal o vertical para cubrir SUVs y techos en segundos",
      "Acople rápido estándar de 1/4 pulgada compatible con la mayoría de hidrolavadoras",
    ],
    categoryType: "garage-tool",
    specs: { power: "1000–3000 PSI", compatibility: "Quick Connect 1/4\"", protection: "Latón Anticorrosivo", portability: "Botella 32 oz (1L)" },
    queryUS: "Chemical Guys TORQ Snow Foam Cannon",
    queryES: "Canon de Espuma Foam Cannon Hidrolavadora",
    ctaLabel: "Ver Foam Cannon TORQ en Amazon",
  },
  TURTLE_WAX_CERAMIC_SPRAY: {
    id: "turtle-wax-ceramic-spray",
    badge: "🛡️ Protección SiO2 6 Meses · Brillo Hidrofóbico",
    title: "Turtle Wax Hybrid Solutions Ceramic Spray Coating — Sellador Cerámico en Spray 16 oz",
    subtitle: "Fórmula con polímeros cerámicos SiO2 que crea un escudo hidrofóbico contra agua, savia y excremento de aves en 15 minutos.",
    features: [
      "Aplicación rápida en spray y microfibra: protege pintura, faros, rines y molduras",
      "Repelencia extrema al agua (beading) que facilita el secado tras cada lavado",
      "Duración comprobada de 4 a 6 meses con dos capas curadas",
    ],
    categoryType: "garage-tool",
    specs: { power: "Polímero SiO2", compatibility: "Pintura, Vidrios y Rines", protection: "UV + Químicos 6 Meses", portability: "Atomizador 16 oz" },
    queryUS: "Turtle Wax Hybrid Solutions Ceramic Spray Coating",
    queryES: "Turtle Wax Hybrid Solutions Ceramic Spray Coating",
    ctaLabel: "Ver Sellador Cerámico Turtle Wax en Amazon",
  },
  NOCO_GENIUS10: {
    id: "noco-genius10",
    badge: "🔌 10A Profesional + Modo Supply 13.6V",
    title: "NOCO GENIUS10 — Cargador, Desulfatador y Fuente 13.6V para Baterías Grandes 12V/6V",
    subtitle: "El doble de rápido que el GENIUS5: ideal para pickups, AGM grandes y para mantener memoria al cambiar la batería en modo Supply.",
    features: [
      "10 Amperios de carga inteligente para baterías de hasta 230 Ah (Plomo, AGM, Gel y Litio LiFePO4)",
      "Incluye modo Force (baterías a 0V) y modo 12V Supply para alimentar el auto al cambiar batería",
      "Sensor térmico integrado y modo Repair por pulsos para recuperar baterías sulfatadas",
    ],
    categoryType: "battery-charger",
    specs: { power: "10 Amperios (Hasta 230 Ah)", compatibility: "12V / 6V + Supply 13.6V", protection: "IP65 + Sensor Térmico", portability: "Pinzas + Ojal M10" },
    queryUS: "NOCO GENIUS10 10A Smart Car Battery Charger",
    queryES: "NOCO GENIUS10 Cargador Bateria 10A 12V",
    ctaLabel: "Ver NOCO GENIUS10 en Amazon",
  },
  WOLFBOX_G900: {
    id: "wolfbox-g900",
    badge: "🪞 Espejo Retrovisor Táctil 12” · 4K + 2.5K",
    title: "WOLFBOX G900 — Dash Cam Espejo Retrovisor Táctil 4K con Cámara Trasera 2.5K y GPS",
    subtitle: "Elimina los puntos ciegos traseros en SUVs y pickups cargadas convirtiendo tu espejo en una pantalla panorámica 4K.",
    features: [
      "Pantalla táctil antirreflejo de 12 pulgadas con ángulo de visión trasera ultra amplio",
      "Grabación frontal 4K UHD y trasera 2.5K con asistencia de líneas guía de estacionamiento",
      "Supercondensador interno de alta resistencia al calor y GPS externo incluido",
    ],
    categoryType: "dash-cam",
    specs: { power: "4K Frontal + 2.5K Trasera", compatibility: "SUV, Van y Pickup", protection: "Supercondensador", portability: "Montaje sobre espejo" },
    queryUS: "WOLFBOX G900 4K Mirror Dash Cam 12 Inch",
    queryES: "WOLFBOX G900 Camara Espejo Retrovisor 4K",
    ctaLabel: "Ver WOLFBOX G900 en Amazon",
  },
  TOPDON_TOPSCAN: {
    id: "topdon-topscan",
    badge: "🛠️ Escáner Bidireccional de Bolsillo · 8 Resets",
    title: "TOPDON TopScan — Escáner OBD2 Bluetooth Bidireccional con Pruebas Activas y Resets",
    subtitle: "Controla actuadores, abre el freno eléctrico EPB, purga el ABS y resetea el BMS de la batería desde tu iPhone o Android.",
    features: [
      "Pruebas bidireccionales activas (electroventilador, inyectores, bomba de gasolina, ventanas)",
      "8 funciones de mantenimiento: EPB, Oil Reset, BMS, DPF, SAS, Throttle, ABS Bleed y TPMS",
      "Diagnóstico completo de todos los módulos del vehículo (Motor, Transmisión, ABS, Airbag SRS)",
    ],
    categoryType: "obd2-scanner",
    specs: { power: "Bluetooth 5.0 OBD2", compatibility: "iOS & Android · Todos Módulos", protection: "CAN / Protocolos OEM", portability: "Tamaño bolsillo" },
    queryUS: "TOPDON TopScan OBD2 Scanner Bluetooth Bidirectional",
    queryES: "TOPDON TopScan Escaner OBD2 Bidireccional",
    ctaLabel: "Ver TOPDON TopScan en Amazon",
  },
  BISSELL_LITTLE_GREEN: {
    id: "bissell-little-green",
    badge: "🧼 #1 Extractora de Tapicería · Manchas Difíciles",
    title: "Bissell Little Green ProHeat — Limpiadora Extractora Portátil para Asientos y Alfombras",
    subtitle: "Inyecta solución limpiadora tibia y succiona manchas profundas de café, grasa o mascotas en la tapicería de tela.",
    features: [
      "Tecnología HeatWave integrada para mantener constante la temperatura del agua al limpiar",
      "Manguera flexible de 4 pies y boquilla de manchas difíciles de 3 pulgadas ideal para cabinas",
      "Tanques separados de agua limpia y sucia fáciles de vaciar en segundos",
    ],
    categoryType: "garage-tool",
    specs: { power: "Succión Profunda + HeatWave", compatibility: "Asientos Tela y Alfombras", protection: "Doble Tanque 48 oz", portability: "Compacta con asa" },
    queryUS: "Bissell Little Green Multi-Purpose Portable Carpet Cleaner",
    queryES: "Bissell SpotClean ProHeat Limpiador Tapiceria",
    ctaLabel: "Ver Bissell Little Green en Amazon",
  },
  TEKTON_TORQUE_WRENCH: {
    id: "tekton-torque-wrench",
    badge: "🔧 Precisión ±4% · Rango 10–150 lb-ft",
    title: "TEKTON 1/2” Drive Click Torque Wrench — Llave Dinamométrica para Tuercas de Rueda",
    subtitle: "Aprieta tus ruedas exactamente al par del fabricante (80–140 lb-ft) para no doblar discos de freno ni partir birlos.",
    features: [
      "Calibración de fábrica ±4% en sentido horario con escala grabada de alto contraste fácil de leer",
      "Cabeza de trinquete reversible de 24 dientes totalmente de acero endurecido (sin plástico)",
      "Incluye estuche rígido de almacenamiento para guardarla siempre en su ajuste mínimo",
    ],
    categoryType: "garage-tool",
    specs: { power: "10–150 lb-ft (13.6–203.5 Nm)", compatibility: "Cuadradillo 1/2\"", protection: "Acero Cromo-Vanadio", portability: "Estuche rígido incluido" },
    queryUS: "TEKTON 1/2 Inch Drive Click Torque Wrench 10-150 ft-lb",
    queryES: "TEKTON Llave Dinamometrica 1/2 Pulgada Ruedas",
    ctaLabel: "Ver Llave TEKTON 1/2” en Amazon",
  },
  DEWALT_DCF891: {
    id: "dewalt-dcf891",
    badge: "💪 800 lb-ft Despegue · Llave de Impacto 1/2”",
    title: "DEWALT 20V MAX XR DCF891 — Llave de Impacto Inalámbrica 1/2” para Ruedas y Chasis",
    subtitle: "Afloja al instante tuercas oxidadas de sedanes, SUVs y pickups con 800 lb-ft de par de despegue y modo Precision Wrench.",
    features: [
      "Hasta 600 lb-ft de apriete y 800 lb-ft de torque de ruptura para birlos pegados",
      "Control Precision Wrench de 4 modos para evitar sobreapretar o dañar roscas",
      "Anillo de retención Hog Ring de 1/2” para cambiar dados de impacto en segundos",
    ],
    categoryType: "garage-tool",
    specs: { power: "800 lb-ft Breakaway · 20V XR", compatibility: "Dados Impacto 1/2\"", protection: "Motor Brushless + LED", portability: "Compacta 1.6 kg" },
    queryUS: "DEWALT 20V MAX XR Impact Wrench 1/2 Inch DCF891",
    queryES: "DEWALT DCF891 Llave Impacto Bateria 1/2",
    ctaLabel: "Ver DEWALT DCF891 en Amazon",
  },
};

export interface ContextualAmazonBundle {
  sectionTitle: string;
  sectionSubtitle: string;
  products: [
    AmazonProductRecommendation,
    AmazonProductRecommendation,
    AmazonProductRecommendation,
  ];
  vsCompetitor?: AmazonProductRecommendation;
}

/**
 * Selecciona los 3 productos de Amazon más relevantes según el slug, categoría y título de la página.
 */
export function getContextualAmazonProducts(
  slug: string,
  category: string,
  title?: string
): ContextualAmazonBundle {
  const text = `${slug} ${category} ${title || ""}`.toLowerCase();

  // 1. Duelo NOCO GB40 vs NOCO GBX45
  if (text.includes("gb40") && text.includes("gbx45")) {
    return {
      sectionTitle: "Duelo en Amazon: NOCO Boost Plus GB40 (1000A) vs NOCO Boost X GBX45 (1250A USB-C)",
      sectionSubtitle:
        "Compara precio y disponibilidad de las dos generaciones del arrancador #1 de NOCO junto con el cargador mantenedor oficial.",
      products: [
        CATALOG.NOCO_GB40,
        CATALOG.NOCO_GBX45,
        CATALOG.NOCO_GENIUS5,
      ],
      vsCompetitor: CATALOG.NOCO_GBX45,
    };
  }

  // 2. Duelo NOCO GB40 vs GOOLOO GP4000
  if (text.includes("gb40") && text.includes("gooloo")) {
    return {
      sectionTitle: "Duelo en Amazon: NOCO Boost Plus GB40 (1000A UltraSafe) vs GOOLOO GP4000 (4000A)",
      sectionSubtitle:
        "Los dos arrancadores de batería portátiles más vendidos en Amazon Estados Unidos frente a frente.",
      products: [
        CATALOG.NOCO_GB40,
        CATALOG.GOOLOO_GP4000,
        CATALOG.NOCO_GB70,
      ],
      vsCompetitor: CATALOG.GOOLOO_GP4000,
    };
  }

  // 3. Pickups, V8, Diésel, GB70 o AVAPOW 6000A
  if (
    text.includes("gb70") ||
    text.includes("avapow") ||
    text.includes("diesel") ||
    text.includes("diésel") ||
    text.includes("pickup") ||
    text.includes("6000a") ||
    text.includes("4000a")
  ) {
    return {
      sectionTitle: "Selección Heavy-Duty en Amazon para Pickups, SUVs V8 y Motores Diésel",
      sectionSubtitle:
        "Arrancadores de 2000A a 6000A y compresor de alto caudal con pinzas directas a la batería de 12V.",
      products: [
        text.includes("avapow") ? CATALOG.AVAPOW_A68_6000A : CATALOG.NOCO_GB70,
        CATALOG.GOOLOO_GP4000,
        CATALOG.VIAIR_88P,
      ],
      vsCompetitor: text.includes("avapow") ? CATALOG.NOCO_GB70 : CATALOG.GOOLOO_GP4000,
    };
  }

  // 4. Duelo Infladores: Fanttik X8 Apex vs Xiaomi
  if (text.includes("fanttik") && text.includes("xiaomi")) {
    return {
      sectionTitle: "Duelo de Infladores Inalámbricos en Amazon: Fanttik X8 Apex vs Xiaomi Air Compressor 2",
      sectionSubtitle:
        "Precisión digital de 150 PSI con parada automática para olvidarte para siempre de las gasolineras.",
      products: [
        CATALOG.FANTTIK_X8_APEX,
        CATALOG.XIAOMI_COMPRESSOR_2,
        CATALOG.ASTROAI_INFLATOR,
      ],
      vsCompetitor: CATALOG.XIAOMI_COMPRESSOR_2,
    };
  }

  // 5. Duelo Infladores: AstroAI vs VIAIR 88P
  if (text.includes("viair") || (text.includes("astroai") && text.includes("88p"))) {
    return {
      sectionTitle: "Compresores de Neumáticos 12V en Amazon: VIAIR 88P Heavy-Duty y AstroAI Digital",
      sectionSubtitle:
        "Desde mantenimiento rápido al encendedor 12V hasta inflado todoterreno con pinzas a la batería.",
      products: [
        CATALOG.VIAIR_88P,
        CATALOG.ASTROAI_INFLATOR,
        CATALOG.FANTTIK_X8_APEX,
      ],
      vsCompetitor: CATALOG.ASTROAI_INFLATOR,
    };
  }

  // 6. Silo o Artículos de Infladores y Neumáticos
  if (
    category === "infladores-y-neumaticos" ||
    text.includes("inflador") ||
    text.includes("compresor") ||
    text.includes("neumatico") ||
    text.includes("llanta") ||
    text.includes("psi") ||
    text.includes("tpms") ||
    text.includes("pinchazo")
  ) {
    return {
      sectionTitle: "Los 3 Mejores Infladores de Neumáticos Portátiles en Amazon Estados Unidos",
      sectionSubtitle:
        "Comparativa de velocidad, caudal L/min y apagado automático digital para auto, SUV y camioneta.",
      products: [
        CATALOG.FANTTIK_X8_APEX,
        CATALOG.ASTROAI_INFLATOR,
        CATALOG.VIAIR_88P,
      ],
      vsCompetitor: CATALOG.ASTROAI_INFLATOR,
    };
  }

  // 7. Dash Cam 3 Canales (Uber, Lyft, Vantrue)
  if (text.includes("vantrue") || text.includes("3-canales") || text.includes("uber") || text.includes("lyft")) {
    return {
      sectionTitle: "Cámaras Dash Cam 4K y 3 Canales con Visión Nocturna STARVIS 2 en Amazon",
      sectionSubtitle:
        "Grabación simultánea de carretera, cabina con infrarrojos y luneta trasera con supercondensador térmico.",
      products: [
        CATALOG.VANTRUE_N4_PRO,
        CATALOG.VIOFO_A229_PLUS,
        CATALOG.REDTIGER_F7NP,
      ],
      vsCompetitor: CATALOG.VIOFO_A229_PLUS,
    };
  }

  // 8. Silo o Artículos de Cámaras Dash Cam
  if (
    category === "camaras-dash-cam-y-seguridad" ||
    text.includes("dash-cam") ||
    text.includes("dash cam") ||
    text.includes("viofo") ||
    text.includes("redtiger") ||
    text.includes("garmin") ||
    text.includes("70mai") ||
    text.includes("starvis") ||
    text.includes("microsd")
  ) {
    return {
      sectionTitle: "Las 3 Mejores Cámaras Dash Cam 4K / STARVIS 2 con Supercondensador en Amazon",
      sectionSubtitle:
        "Visión nocturna de matrículas HDR, Wi-Fi 5GHz, GPS y Modo Parking 24 horas resistente al calor extremo.",
      products: [
        text.includes("redtiger") ? CATALOG.REDTIGER_F7NP : CATALOG.VIOFO_A229_PLUS,
        text.includes("redtiger") ? CATALOG.VIOFO_A229_PLUS : CATALOG.REDTIGER_F7NP,
        CATALOG.VANTRUE_N4_PRO,
      ],
      vsCompetitor: CATALOG.REDTIGER_F7NP,
    };
  }

  // 9. Silo o Artículos de Diagnóstico OBD2 y Check Engine
  if (
    category === "diagnostico-obd2-y-codigos" ||
    text.includes("obd2") ||
    text.includes("check-engine") ||
    text.includes("check engine") ||
    text.includes("bluedriver") ||
    text.includes("ancel") ||
    text.includes("p0420") ||
    text.includes("p0300") ||
    text.includes("p0171") ||
    text.includes("p0455") ||
    text.includes("codigo")
  ) {
    return {
      sectionTitle: "Los Mejores Escáneres OBD2 en Español para Diagnosticar y Borrar Check Engine",
      sectionSubtitle:
        "Ahorra cientos de dólares en el taller leyendo códigos de motor, ABS y Airbag desde casa.",
      products: [
        CATALOG.BLUEDRIVER_OBD2,
        CATALOG.ANCEL_AD310,
        CATALOG.NOCO_GENIUS5,
      ],
      vsCompetitor: CATALOG.ANCEL_AD310,
    };
  }

  // 10. Cargadores y Mantenedores de Batería (NOCO Genius5)
  if (
    text.includes("genius5") ||
    text.includes("mantenedor") ||
    text.includes("cargador") ||
    text.includes("desulfatador") ||
    text.includes("agm")
  ) {
    return {
      sectionTitle: "Cuidado Completo de Baterías 12V en Amazon: Mantenedor Inteligente + Arrancadores",
      sectionSubtitle:
        "Mantén y desulfata tu batería en el garaje con el NOCO GENIUS5 y lleva protección portátil en la guantera.",
      products: [
        CATALOG.NOCO_GENIUS5,
        CATALOG.NOCO_GB40,
        CATALOG.NOCO_GBX45,
      ],
      vsCompetitor: CATALOG.NOCO_GB40,
    };
  }

  // 11. Tecnología, CarPlay Inalámbrico, Soportes e Inversores
  if (
    category === "tecnologia-y-conectividad-auto" ||
    text.includes("carplay") ||
    text.includes("android auto") ||
    text.includes("ottocast") ||
    text.includes("carlinkit") ||
    text.includes("motorola ma1") ||
    text.includes("inversor") ||
    text.includes("bestek") ||
    text.includes("qi2") ||
    text.includes("magsafe") ||
    text.includes("usb-c")
  ) {
    return {
      sectionTitle: "Tecnología y Conectividad Top en Amazon para tu Auto (CarPlay + Energía 12V)",
      sectionSubtitle:
        "Adaptadores inalámbricos de baja latencia e inversores de corriente 12V a 110V más fiables en Amazon EE. UU.",
      products: [
        text.includes("motorola") ? CATALOG.MOTOROLA_MA1 : text.includes("carlinkit") ? CATALOG.CARLINKIT_5_2AIR : CATALOG.OTTOCAST_U2_AIR_PRO,
        text.includes("inversor") || text.includes("bestek") ? CATALOG.BESTEK_300W_INVERTER : CATALOG.CARLINKIT_5_2AIR,
        CATALOG.BESTEK_300W_INVERTER,
      ],
      vsCompetitor: CATALOG.CARLINKIT_5_2AIR,
    };
  }

  // 12. Iluminación LED, Faros y Visibilidad
  if (
    category === "iluminacion-y-visibilidad-led" ||
    text.includes("h11") ||
    text.includes("9005") ||
    text.includes("auxito") ||
    text.includes("sealight") ||
    text.includes("faros") ||
    text.includes("antiniebla") ||
    text.includes("canbus") ||
    text.includes("cerakote")
  ) {
    return {
      sectionTitle: "Iluminación LED Homologada y Restauración de Faros en Amazon",
      sectionSubtitle:
        "Bombillas LED con patrón de haz 1:1 sin deslumbrar y sellador cerámico UV para máxima visibilidad nocturna.",
      products: [
        text.includes("sealight") ? CATALOG.SEALIGHT_S2_9005 : CATALOG.AUXITO_H11_LED,
        text.includes("sealight") ? CATALOG.AUXITO_H11_LED : CATALOG.SEALIGHT_S2_9005,
        CATALOG.CERAKOTE_HEADLIGHT_KIT,
      ],
      vsCompetitor: CATALOG.SEALIGHT_S2_9005,
    };
  }

  // 13. Lavado Exterior, Foam Cannon y Detailing
  if (
    category === "lavado-exterior-y-detailing" ||
    text.includes("espuma") ||
    text.includes("foam") ||
    text.includes("hidrolavadora") ||
    text.includes("sun joe") ||
    text.includes("ceramico") ||
    text.includes("cerámico") ||
    text.includes("turtle wax") ||
    text.includes("detailing") ||
    text.includes("arcilla")
  ) {
    return {
      sectionTitle: "Equipamiento de Lavado Exterior y Protección Cerámica en Amazon",
      sectionSubtitle:
        "Hidrolavadora segura, cañón de espuma sin rayones y sellador cerámico SiO2 de 6 meses de duración.",
      products: [
        text.includes("sun-joe") || text.includes("hidrolavadora") ? CATALOG.SUN_JOE_SPX3000 : CATALOG.CHEMICAL_GUYS_TORQ_FOAM,
        text.includes("sun-joe") || text.includes("hidrolavadora") ? CATALOG.CHEMICAL_GUYS_TORQ_FOAM : CATALOG.SUN_JOE_SPX3000,
        CATALOG.TURTLE_WAX_CERAMIC_SPRAY,
      ],
      vsCompetitor: CATALOG.CHEMICAL_GUYS_TORQ_FOAM,
    };
  }

  // 14. Herramientas específicas nuevas (Tekton / DEWALT / Bissell / Topdon / Wolfbox / Genius10)
  if (text.includes("topdon") || text.includes("bidireccional") || text.includes("epb") || text.includes("dpf")) {
    return {
      sectionTitle: "Escáneres OBD2 Bidireccionales y de Diagnóstico Avanzado en Amazon",
      sectionSubtitle: "Pruebas activas, reset EPB, purga de ABS y análisis de módulos desde tu smartphone.",
      products: [CATALOG.TOPDON_TOPSCAN, CATALOG.BLUEDRIVER_OBD2, CATALOG.ANCEL_AD310],
      vsCompetitor: CATALOG.BLUEDRIVER_OBD2,
    };
  }

  if (text.includes("wolfbox") || text.includes("espejo")) {
    return {
      sectionTitle: "Cámaras Dash Cam Espejo Retrovisor 4K y STARVIS 2 en Amazon",
      sectionSubtitle: "Pantallas táctiles de 12 pulgadas y visión nocturna HDR sin puntos ciegos.",
      products: [CATALOG.WOLFBOX_G900, CATALOG.VIOFO_A229_PLUS, CATALOG.REDTIGER_F7NP],
      vsCompetitor: CATALOG.VIOFO_A229_PLUS,
    };
  }

  if (text.includes("bissell") || text.includes("extractora") || text.includes("ozono")) {
    return {
      sectionTitle: "Limpieza Profunda de Tapicería y Asientos en Amazon",
      sectionSubtitle: "Extractoras de inyección-succión y aspiradoras brushless para dejar el interior como nuevo.",
      products: [CATALOG.BISSELL_LITTLE_GREEN, CATALOG.FANTTIK_V8_APEX_VACUUM, CATALOG.TURTLE_WAX_CERAMIC_SPRAY],
      vsCompetitor: CATALOG.FANTTIK_V8_APEX_VACUUM,
    };
  }

  if (text.includes("tekton") || text.includes("dinamometrica") || text.includes("impacto") || text.includes("dewalt dcf891")) {
    return {
      sectionTitle: "Herramientas de Torque e Impacto para Ruedas y Garaje en Amazon",
      sectionSubtitle: "Afloja birlos oxidados sin esfuerzo y aprieta siempre al par exacto del fabricante.",
      products: [CATALOG.TEKTON_TORQUE_WRENCH, CATALOG.DEWALT_DCF891, CATALOG.FANTTIK_X8_APEX],
      vsCompetitor: CATALOG.DEWALT_DCF891,
    };
  }

  // 15. Limpieza Interior, Aspiradoras y Organización
  if (
    category === "cuidado-interior-y-organizacion" ||
    text.includes("aspiradora") ||
    text.includes("interior") ||
    text.includes("maletero") ||
    text.includes("pelos") ||
    text.includes("alfombrilla")
  ) {
    return {
      sectionTitle: "Equipamiento Recomendado en Amazon para Limpieza Interior y Orden en el Maletero",
      sectionSubtitle:
        "Aspiradora brushless de 19.000 Pa + los dos accesorios esenciales que nunca deben faltar en tu organizador.",
      products: [
        CATALOG.FANTTIK_V8_APEX_VACUUM,
        CATALOG.BISSELL_LITTLE_GREEN,
        CATALOG.FANTTIK_X8_APEX,
      ],
      vsCompetitor: CATALOG.BISSELL_LITTLE_GREEN,
    };
  }

  // 16. Default / Home / Emergencias / Herramientas / Arrancadores: La Trilogía Esencial del Conductor
  return {
    sectionTitle: "El Kit Esencial Garaje Listo en Amazon: Arrancador 12V + Inflador 150 PSI + Dash Cam",
    sectionSubtitle:
      "Los 3 accesorios mejor valorados en Amazon Estados Unidos para no quedarte nunca varado por batería, neumáticos o accidentes.",
    products: [
      CATALOG.NOCO_GB40,
      CATALOG.FANTTIK_X8_APEX,
      CATALOG.REDTIGER_F7NP,
    ],
    vsCompetitor: CATALOG.GOOLOO_GP4000,
  };
}
