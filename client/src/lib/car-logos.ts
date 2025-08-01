// Car logo mapping for Cardog Icons
// Maps car make names to their corresponding Cardog Icons component names

export const carLogoMapping: Record<string, string> = {
  // Popular brands
  "Toyota": "ToyotaLogo",
  "Honda": "HondaLogo", 
  "Nissan": "NissanLogo",
  "Ford": "FordLogo",
  "Chevrolet": "ChevroletLogo",
  "Hyundai": "HyundaiLogo",
  "Kia": "KiaLogo",
  "Volkswagen": "VolkswagenLogo",
  "BMW": "BMWLogo",
  "Mercedes-Benz": "MBLogo",
  "Audi": "AudiLogo",
  "Mazda": "MazdaLogo",
  "Subaru": "SubaruLogo",
  "Mitsubishi": "MitsubishiLogo",
  "BYD": "BYDLogo",
  
  // American brands
  "GMC": "GMCLogo",
  "Cadillac": "CadillacLogo",
  "Lincoln": "LincolnLogo",
  "Jeep": "JeepLogo",
  "Ram": "RAMLogo",
  "Dodge": "DodgeLogo",
  "Chrysler": "ChryslerLogo",
  "Tesla": "TeslaLogo",
  
  // European luxury
  "Porsche": "PorscheLogo",
  "Volvo": "VolvoLogo",
  "Jaguar": "JaguarLogo",
  "Land Rover": "LandroverLogo",
  "MINI": "MiniLogo",
  "Alfa Romeo": "AlfaRomeoLogo",
  "Fiat": "FiatLogo",
  
  // Ultra-luxury
  "Bentley": "BentleyLogo",
  "Rolls-Royce": "RollsRoyceLogo",
  "Lamborghini": "LamborghiniLogo",
  "Ferrari": "FerrariLogo",
  "Maserati": "MaseratiLogo",
  "Aston Martin": "AstonMartinLogo",
  "McLaren": "MclarenLogo",
  "Lotus": "LotusLogo",
  
  // Japanese luxury
  "Infiniti": "InfinitiLogo",
  "Lexus": "LexusLogo",
  "Acura": "AcuraLogo",
  
  // Korean
  "Genesis": "GenesisLogo",
  
  // Electric specialists
  "Lucid": "LucidLogo",
  "Polestar": "PolestarLogo",
  "VinFast": "VinfastLogo",
  
  // Other
  "Hummer": "HummerLogo"
};

// Get the logo component name for a car make
export const getCarLogoComponent = (make: string): string | null => {
  return carLogoMapping[make] || null;
};

// Check if a make has a logo available
export const hasCarLogo = (make: string): boolean => {
  return make in carLogoMapping;
};