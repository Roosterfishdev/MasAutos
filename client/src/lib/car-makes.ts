// Comprehensive list of car manufacturers organized by region and popularity
export const carMakes = [
  // Popular Global Brands (sorted by market presence)
  "Toyota",
  "Honda",
  "Nissan",
  "Ford",
  "Chevrolet",
  "Hyundai",
  "Kia",
  "Volkswagen",
  "BMW",
  "Mercedes-Benz",
  "Audi",
  "Mazda",
  "Subaru",
  "Mitsubishi",
  "Suzuki",
  "Isuzu",
  
  // American Brands
  "GMC",
  "Cadillac",
  "Buick",
  "Lincoln",
  "Jeep",
  "Ram",
  "Dodge",
  "Chrysler",
  "Tesla",
  
  // European Luxury & Premium
  "Porsche",
  "Volvo",
  "Jaguar",
  "Land Rover",
  "Range Rover",
  "MINI",
  "Alfa Romeo",
  "Fiat",
  "Peugeot",
  "Citroën",
  "Renault",
  "Opel",
  "SEAT",
  "Škoda",
  
  // Ultra-Luxury & Exotic
  "Bentley",
  "Rolls-Royce",
  "Lamborghini",
  "Ferrari",
  "Maserati",
  "Aston Martin",
  "McLaren",
  "Bugatti",
  "Lotus",
  
  // Chinese Brands (Popular in Costa Rica)
  "BYD",
  "Geely",
  "MG",
  "Chery",
  "Great Wall",
  "JAC",
  "Changan",
  "BAIC",
  "Foton",
  "Dongfeng",
  
  // Korean Brands
  "Genesis",
  "SsangYong",
  "Daewoo",
  
  // Japanese Specialty
  "Infiniti",
  "Lexus",
  "Acura",
  "Daihatsu",
  "Hino",
  
  // Indian Brands
  "Tata",
  "Mahindra",
  
  // Electric Vehicle Specialists
  "Rivian",
  "Lucid",
  "Fisker",
  "Polestar",
  "NIO",
  "Xpeng",
  "Li Auto",
  "VinFast",
  
  // Commercial & Specialty
  "Freightliner",
  "Peterbilt",
  "Kenworth",
  "Volvo Trucks",
  "Scania",
  "MAN",
  "Iveco",
  "DAF",
  
  // Other Notable Brands
  "Smart",
  "Scion",
  "Saab",
  "Saturn",
  "Pontiac",
  "Hummer",
  "DS Automobiles",
  "Alpine",
  "Cupra",
  "Abarth",
  "Lada",
  "UAZ",
  "Proton",
  "Perodua",
  
  // Motorcycle Manufacturers (that also make cars)
  "Can-Am",
  "Polaris"
].sort(); // Alphabetically sorted for easy selection

// Popular makes in Costa Rica specifically
export const popularMakesInCostaRica = [
  "Toyota",
  "Honda",
  "Nissan",
  "Hyundai",
  "Kia",
  "Chevrolet",
  "Ford",
  "Suzuki",
  "Mitsubishi",
  "Mazda",
  "Volkswagen",
  "BYD",
  "Geely",
  "MG",
  "Chery",
  "JAC"
];

// Get makes organized by popularity (popular first, then alphabetical)
export const getOrganizedMakes = () => {
  const popular = popularMakesInCostaRica;
  const others = carMakes.filter(make => !popular.includes(make));
  
  return {
    popular,
    others
  };
};