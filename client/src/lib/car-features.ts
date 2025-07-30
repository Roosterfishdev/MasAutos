// Comprehensive car features list in Spanish for Costa Rica market
export const carFeatures = [
  // Safety & Security Features
  "Dirección Hidráulica/Electroasistida",
  "Cierre central",
  "Frenos ABS",
  "Bolsa de aire",
  "Alarma",
  "Control crucero",
  "Control electrónico de estabilidad",
  "Control de descenso",
  "Sensores de retroceso",
  "Sensores frontales",
  "Cámara de retroceso",
  
  // Comfort & Convenience
  "Asientos eléctricos",
  "Vidrios tintados",
  "Vidrios eléctricos",
  "Aire acondicionado",
  "Aire acondicionado climatizado",
  "Asiento con memoria",
  "Volante multifuncional",
  "Volante ajustable",
  "Desempañador Trasero",
  "Sunroof/techo panorámico",
  
  // Technology & Entertainment
  "Control de radio en el volante",
  "Radio con USB/AUX",
  "Apple CarPlay",
  "Android Auto",
  "Bluetooth",
  "Computadora de viaje",
  "Revisión Técnica al día",
  
  // Lighting & Visibility
  "Espejos eléctricos",
  "Retrovisores auto-retractibles",
  "Luces de Xenón/Bixenón",
  "Aros de lujo",
  "Halógenos",
  "Sensor de lluvia",
  "Llave inteligente/botón de arranque",
  
  // Engine & Performance
  "Turbo",
  "Caja de cambios dual",
  "Tapicería de cuero",
  "Cámara 360"
];

// Group features by category for better organization
export const featureCategories = {
  "Seguridad": [
    "Dirección Hidráulica/Electroasistida",
    "Cierre central",
    "Frenos ABS",
    "Bolsa de aire",
    "Alarma",
    "Control crucero",
    "Control electrónico de estabilidad",
    "Control de descenso",
    "Sensores de retroceso",
    "Sensores frontales",
    "Cámara de retroceso"
  ],
  "Comodidad": [
    "Asientos eléctricos",
    "Vidrios tintados",
    "Vidrios eléctricos",
    "Aire acondicionado",
    "Aire acondicionado climatizado",
    "Asiento con memoria",
    "Volante multifuncional",
    "Volante ajustable",
    "Desempañador Trasero",
    "Sunroof/techo panorámico"
  ],
  "Tecnología": [
    "Control de radio en el volante",
    "Radio con USB/AUX",
    "Apple CarPlay",
    "Android Auto",
    "Bluetooth",
    "Computadora de viaje",
    "Revisión Técnica al día"
  ],
  "Iluminación y Visibilidad": [
    "Espejos eléctricos",
    "Retrovisores auto-retractibles",
    "Luces de Xenón/Bixenón",
    "Aros de lujo",
    "Halógenos",
    "Sensor de lluvia",
    "Llave inteligente/botón de arranque"
  ],
  "Motor y Rendimiento": [
    "Turbo",
    "Caja de cambios dual",
    "Tapicería de cuero",
    "Cámara 360"
  ]
};

// Get all features as a flat array
export const getAllFeatures = () => carFeatures;

// Get features organized by category
export const getFeaturesByCategory = () => featureCategories;