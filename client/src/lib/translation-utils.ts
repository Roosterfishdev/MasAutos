// Utility for translating car features and other dynamic content
export const getTranslatedFeatureName = (feature: string, t: (key: string) => string): string => {
  const featureMap: Record<string, string> = {
    "Dirección Hidráulica/Electroasistida": "feature.powerSteering",
    "Cierre central": "feature.centralLocking",
    "Frenos ABS": "feature.abs",
    "Bolsa de aire": "feature.airbags",
    "Alarma": "feature.alarm",
    "Control crucero": "feature.cruiseControl",
    "Control electrónico de estabilidad": "feature.stabilityControl",
    "Control de descenso": "feature.hillDescent",
    "Sensores de retroceso": "feature.parkingSensors",
    "Sensores frontales": "feature.frontSensors",
    "Cámara de retroceso": "feature.backupCamera",
    "Asientos eléctricos": "feature.electricSeats",
    "Vidrios tintados": "feature.tintedWindows",
    "Vidrios eléctricos": "feature.electricWindows",
    "Aire acondicionado": "feature.airConditioning",
    "Aire acondicionado climatizado": "feature.climateControl",
    "Asiento con memoria": "feature.seatMemory",
    "Volante multifuncional": "feature.multifunctionSteering",
    "Volante ajustable": "feature.adjustableSteering",
    "Desempañador Trasero": "feature.rearDefogger",
    "Sunroof/techo panorámico": "feature.sunroof",
    "Control de radio en el volante": "feature.steeringControls",
    "Radio con USB/AUX": "feature.usbAux",
    "Apple CarPlay": "feature.carplay",
    "Android Auto": "feature.androidAuto",
    "Bluetooth": "feature.bluetooth",
    "Computadora de viaje": "feature.tripComputer",
    "Revisión Técnica al día": "feature.inspection",
    "Espejos eléctricos": "feature.electricMirrors",
    "Retrovisores auto-retractibles": "feature.foldingMirrors",
    "Luces de Xenón/Bixenón": "feature.xenonLights",
    "Aros de lujo": "feature.alloyWheels",
    "Halógenos": "feature.halogen",
    "Sensor de lluvia": "feature.rainSensor",
    "Llave inteligente/botón de arranque": "feature.smartKey",
    "Turbo": "feature.turbo",
    "Caja de cambios dual": "feature.dualClutch",
    "Tapicería de cuero": "feature.leatherSeats",
    "Cámara 360": "feature.camera360"
  };

  const translationKey = featureMap[feature];
  return translationKey ? t(translationKey) : feature;
};

export const getTranslatedCategoryName = (category: string, t: (key: string) => string): string => {
  const categoryMap: Record<string, string> = {
    "Seguridad": "features.safety",
    "Comodidad": "features.comfort", 
    "Tecnología": "features.technology",
    "Iluminación y Visibilidad": "features.lighting",
    "Motor y Rendimiento": "features.performance"
  };

  const translationKey = categoryMap[category];
  return translationKey ? t(translationKey) : category;
};