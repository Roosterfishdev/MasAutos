import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Translation resources
const resources = {
  en: {
    translation: {
      // Navigation & Layout
      "nav.home": "Home",
      "nav.login": "Login",
      "nav.signup": "Sign Up",
      "nav.dashboard": "Dashboard",
      "nav.logout": "Logout",
      
      // Common
      "common.loading": "Loading...",
      "common.submit": "Submit",
      "common.cancel": "Cancel",
      "common.save": "Save",
      "common.delete": "Delete",
      "common.edit": "Edit",
      "common.back": "Back",
      "common.next": "Next",
      "common.previous": "Previous",
      "common.search": "Search",
      "common.filter": "Filter",
      "common.clear": "Clear",
      "common.close": "Close",
      "common.open": "Open",
      "common.view": "View",
      "common.required": "Required",
      "common.optional": "Optional",
      "common.backToHome": "Back to Home",
      "common.yes": "Yes",
      "common.no": "No",
      
      // Home Page
      "home.title": "Find Your Perfect Car in Costa Rica",
      "home.subtitle": "Browse thousands of cars from trusted dealers and individuals",
      "home.searchPlaceholder": "Search by make, model, or keyword...",
      "home.browseAll": "Browse All Cars",
      "home.featuredCars": "Featured Cars",
      "home.featuredDescription": "Discover our handpicked selection of quality vehicles",
      "home.howItWorks": "How It Works",
      "home.step1": "Search & Filter",
      "home.step1Desc": "Find cars that match your criteria",
      "home.step2": "Contact Seller",
      "home.step2Desc": "Connect directly with verified sellers",
      "home.step3": "Complete Purchase",
      "home.step3Desc": "Finalize your car purchase safely",
      
      // Authentication
      "auth.login": "Log In",
      "auth.signup": "Sign Up",
      "auth.email": "Email",
      "auth.password": "Password",
      "auth.confirmPassword": "Confirm Password",
      "auth.firstName": "First Name",
      "auth.lastName": "Last Name",
      "auth.phone": "Phone",
      "auth.role": "Account Type",
      "auth.individual": "Individual Seller",
      "auth.agency": "Car Agency",
      "auth.loginSuccess": "Welcome back!",
      "auth.signupSuccess": "Account created successfully!",
      "auth.loginError": "Invalid credentials",
      "auth.signupError": "Failed to create account",
      "auth.alreadyHaveAccount": "Already have an account?",
      "auth.dontHaveAccount": "Don't have an account?",
      
      // Agency Signup
      "agency.title": "Agency Information",
      "agency.name": "Agency Name",
      "agency.address": "Address",
      "agency.provincia": "Province",
      "agency.canton": "Canton",
      "agency.contactEmail": "Contact Email",
      "agency.contactPhone": "Contact Phone",
      "agency.whatsapp": "WhatsApp Number",
      "agency.website": "Website",
      "agency.description": "Description",
      "agency.trialInfo": "30-day free trial, then ₡10,000/month",
      "agency.freeTrial": "Free Trial",
      "agency.trialEnds": "Trial ends",
      "agency.billingAfterTrial": "$10/month billing starts after trial",
      
      // Dashboard
      "dashboard.welcome": "Welcome to your dashboard",
      "dashboard.stats": "Your Statistics",
      "dashboard.totalCars": "Total Cars",
      "dashboard.activeCars": "Active Listings",
      "dashboard.views": "Total Views",
      "dashboard.messages": "Messages",
      "dashboard.addNewListing": "Add New Listing",
      "dashboard.manageCars": "Manage Your Cars",
      "dashboard.viewProfile": "View Profile",
      "dashboard.accountSettings": "Account Settings",
      "dashboard.quickActions": "Quick Actions",
      "dashboard.quickActionsDesc": "Get started with your agency account",
      "dashboard.editProfile": "Edit Profile",
      "dashboard.manageInventory": "Manage Inventory",
      "dashboard.viewAnalytics": "View Analytics",
      "dashboard.manageAgencyDesc": "Manage your agency and inventory",
      "dashboard.manageListingsDesc": "Manage your car listings",
      "dashboard.agencyProfile": "Agency Profile",
      "dashboard.yourProfile": "Your Profile",
      "dashboard.inquiries": "Inquiries",
      "dashboard.thisMonth": "This Month",
      "dashboard.recentActivity": "Recent Activity",
      "dashboard.noRecentActivity": "No recent activity",
      "dashboard.activityDescription": "Your listings and inquiries will appear here",
      
      // Navigation
      "nav.buy": "Buy",
      "nav.sell": "Sell", 
      "nav.finance": "Finance",
      "nav.about": "About",
      "nav.profile": "Profile",
      
      // Search & Sorting
      "common.sortBy": "Sort by",
      "sort.priceLowToHigh": "Price: Low to High",
      "sort.priceHighToLow": "Price: High to Low", 
      "sort.yearNewestFirst": "Year: Newest First",
      "sort.mileageLowToHigh": "Mileage: Low to High",
      "search.anyMake": "Any Make",
      "search.anyModel": "Any Model",
      "search.anyPrice": "Any Price",
      "search.anyYear": "Any Year",
      "search.maxPrice": "Max Price",
      
      // Car Details
      "car.viewDetails": "View Details",
      "car.miles": "mi",
      "car.notFound": "Car Not Found",
      "car.notFoundDesc": "The listing you're looking for doesn't exist or has been removed.",
      "car.generalInformation": "General Information",
      "car.characteristics": "Characteristics",
      
      // Home Page
      "home.loadMoreCars": "Load More Cars",
      
      // Errors
      "error.failedToLoadCars": "Failed to load cars. Please try again later.",
      
      // Fuel Types
      "fuel.gas": "Gas",
      "fuel.gasoline": "Gasoline",
      "fuel.diesel": "Diesel",
      "fuel.electric": "Electric",
      "fuel.hybrid": "Hybrid",
      
      // Car Listing Form
      "car.addTitle": "Add New Car Listing",
      "car.basicInfo": "Basic Information",
      "car.title": "Listing Title",
      "car.make": "Make",
      "car.model": "Model",
      "car.year": "Year",
      "car.mileage": "Mileage",
      "car.condition": "Condition",
      "car.price": "Price",
      "car.currency": "Currency",
      "car.description": "Description",
      "car.type": "Vehicle Type",
      "car.fuelType": "Fuel Type",
      "car.acceptsTrade": "Accepts Trade",
      "car.acceptsTradeDesc": "Check if you're willing to accept another vehicle as part payment",
      "car.features": "Vehicle Features",
      "car.featuresDesc": "Select all features that apply to your vehicle",
      "car.images": "Images & Videos",
      "car.imagesDesc": "Upload up to 20 images and videos",
      "car.selectMakeFirst": "Select make first",
      "car.selectModel": "Select {{make}} model",
      "car.enterModel": "Enter {{make}} model",
      "car.modelsNotAvailable": "Models database not available for {{make}}. Please enter manually.",
      "car.pleasSelectMake": "Please select a car make first.",
      "car.uploadFiles": "Upload images and videos",
      "car.uploadDesc": "PNG, JPG, MP4 up to 10MB each. Maximum 20 files.",
      "car.chooseFiles": "Choose Files",
      "car.createListing": "Create Listing",
      "car.listingCreated": "Car listing created successfully!",
      "car.listingError": "Failed to create listing",
      
      // Multi-step form
      "steps.basicInfoDesc": "Make, model, year, and pricing",
      "steps.vehicleDetails": "Vehicle Details", 
      "steps.vehicleDetailsDesc": "Description and features",
      "steps.uploadImagesDesc": "Add photos of your vehicle",
      "steps.reviewPublish": "Review & Publish",
      "steps.reviewPublishDesc": "Final review before publishing",
      
      // Form validation
      "validation.completeRequired": "Please complete required fields",
      "validation.fillRequired": "Fill in all required information before proceeding",
      "validation.invalidDescription": "Invalid Description", 
      "validation.descriptionSpam": "Description cannot contain links, spam, or inappropriate content",
      "validation.imagesRequired": "Images Required",
      "validation.uploadOneImage": "Please upload at least one image of your car",
      
      // Contact & Seller
      "seller.agency": "Agency",
      "seller.individual": "Individual Seller", 
      "seller.infoNotAvailable": "Seller information not available",
      "contact.call": "Call",
      "contact.whatsapp": "WhatsApp",
      "contact.sendEmail": "Send Email",
      "contact.viewAgency": "View Agency",
      "safety.title": "Safety Tip",
      "safety.message": "Always verify the seller's identity and the vehicle before making any financial transaction",
      
      // Common navigation
      "common.previous": "Previous",
      "common.next": "Next",
      
      // Car form additional fields  
      "car.selectMake": "Select car make",
      "car.selectCondition": "Select condition",
      "car.enterPrice": "Enter price",
      "car.selectVehicleType": "Select vehicle type", 
      "car.selectFuelType": "Select fuel type",
      "car.publishing": "Publishing...",
      "car.publishListing": "Publish Listing",
      
      // Multi-step form guidance
      "steps.followSteps": "Follow the steps below to create your car listing",
      
      // Form descriptions and placeholders
      "car.descriptionPlaceholder": "Describe your vehicle's condition, history, and any additional details...",
      "car.imagesUploadDesc": "Upload up to 10 high-quality images of your vehicle",
      "car.dropImages": "Drop images here or click to upload",
      "car.imageRequirements": "PNG, JPG, JPEG up to 2MB each. Maximum 10 images",
      "car.uploadedImages": "Uploaded Images",
      
      // Stats section
      "stats.whyChoose": "Why Choose MasAutos?",
      "stats.description": "Join thousands of satisfied customers who found their perfect car through our platform",
      
      // Footer section
      "footer.browse": "Browse",
      "footer.searchCars": "Search Cars",
      "footer.advancedSearch": "Advanced Search",
      "footer.popularMakes": "Popular Makes",
      "footer.featuredDealers": "Featured Dealers",
      "footer.sell": "Sell",
      "footer.sellYourCar": "Sell Your Car",
      "footer.instantValuation": "Instant Valuation",
      "footer.sellingTips": "Selling Tips",
      "footer.dealerPortal": "Dealer Portal",
      "footer.support": "Support",
      "footer.helpCenter": "Help Center",
      "footer.contactUs": "Contact Us",
      "footer.financing": "Financing",
      "footer.warranty": "Warranty",
      "footer.description": "Find your perfect car with confidence. We connect buyers and sellers with quality vehicles and transparent pricing.",
      "footer.copyright": "© 2024 MasAutos. All rights reserved.",
      "footer.privacyPolicy": "Privacy Policy",
      "footer.termsOfService": "Terms of Service",
      "footer.cookiePolicy": "Cookie Policy",
      
      // Car Conditions
      "condition.new": "New",
      "condition.excellent": "Excellent", 
      "condition.likenew": "Like New",
      "condition.good": "Good",
      "condition.fair": "Fair",
      "condition.used": "Used",
      "condition.damaged": "Damaged",
      
      // Vehicle Types
      "type.suv": "SUV",
      "type.smallsuv": "Small SUV",
      "type.pickup4x4": "Pickup 4x4",
      "type.pickup4x2": "Pickup 4x2",
      "type.hatchback": "Hatchback",
      "type.crossover": "Crossover",
      "type.convertible": "Convertible",
      "type.sedan": "Sedan",
      "type.van": "Van",
      "type.coupe": "Coupe",
      

      
      // Car Features Categories
      "features.safety": "Safety",
      "features.comfort": "Comfort",
      "features.technology": "Technology",
      "features.lighting": "Lighting & Visibility",
      "features.performance": "Engine & Performance",
      
      // Car Features
      "feature.powerSteering": "Power/Electric Steering",
      "feature.centralLocking": "Central Locking",
      "feature.abs": "ABS Brakes",
      "feature.airbags": "Airbags",
      "feature.alarm": "Alarm System",
      "feature.cruiseControl": "Cruise Control",
      "feature.stabilityControl": "Electronic Stability Control",
      "feature.hillDescent": "Hill Descent Control",
      "feature.parkingSensors": "Parking Sensors",
      "feature.frontSensors": "Front Sensors",
      "feature.backupCamera": "Backup Camera",
      "feature.electricSeats": "Electric Seats",
      "feature.tintedWindows": "Tinted Windows",
      "feature.electricWindows": "Electric Windows",
      "feature.airConditioning": "Air Conditioning",
      "feature.climateControl": "Climate Control",
      "feature.seatMemory": "Seat Memory",
      "feature.multifunctionSteering": "Multifunction Steering Wheel",
      "feature.adjustableSteering": "Adjustable Steering",
      "feature.rearDefogger": "Rear Defogger",
      "feature.sunroof": "Sunroof/Panoramic Roof",
      "feature.steeringControls": "Steering Wheel Radio Controls",
      "feature.usbAux": "USB/AUX Radio",
      "feature.carplay": "Apple CarPlay",
      "feature.androidAuto": "Android Auto",
      "feature.bluetooth": "Bluetooth",
      "feature.tripComputer": "Trip Computer",
      "feature.inspection": "Technical Inspection Up to Date",
      "feature.electricMirrors": "Electric Mirrors",
      "feature.foldingMirrors": "Auto-Folding Mirrors",
      "feature.xenonLights": "Xenon/Bi-Xenon Lights",
      "feature.alloyWheels": "Alloy Wheels",
      "feature.halogen": "Halogen Lights",
      "feature.rainSensor": "Rain Sensor",
      "feature.smartKey": "Smart Key/Push Start",
      "feature.turbo": "Turbo",
      "feature.dualClutch": "Dual Clutch Transmission",
      "feature.leatherSeats": "Leather Upholstery",
      "feature.camera360": "360° Camera",
      
      // Provinces
      "province.sanJose": "San José",
      "province.alajuela": "Alajuela",
      "province.cartago": "Cartago",
      "province.heredia": "Heredia",
      "province.guanacaste": "Guanacaste",
      "province.puntarenas": "Puntarenas",
      "province.limon": "Limón",
      
      // Error Messages
      "error.required": "This field is required",
      "error.email": "Please enter a valid email",
      "error.minLength": "Minimum {{count}} characters required",
      "error.maxLength": "Maximum {{count}} characters allowed",
      "error.number": "Please enter a valid number",
      "error.url": "Please enter a valid URL",
      "error.generic": "An error occurred. Please try again.",
      
      // Success Messages
      "success.saved": "Changes saved successfully",
      "success.deleted": "Deleted successfully",
      "success.created": "Created successfully",
      "success.updated": "Updated successfully"
    }
  },
  es: {
    translation: {
      // Navigation & Layout
      "nav.home": "Inicio",
      "nav.login": "Iniciar Sesión",
      "nav.signup": "Registrarse",
      "nav.dashboard": "Panel",
      "nav.logout": "Cerrar Sesión",
      
      // Common
      "common.loading": "Cargando...",
      "common.submit": "Enviar",
      "common.cancel": "Cancelar",
      "common.save": "Guardar",
      "common.delete": "Eliminar",
      "common.edit": "Editar",
      "common.back": "Atrás",
      "common.next": "Siguiente",
      "common.previous": "Anterior",
      "common.search": "Buscar",
      "common.filter": "Filtrar",
      "common.clear": "Limpiar",
      "common.close": "Cerrar",
      "common.open": "Abrir",
      "common.view": "Ver",
      "common.required": "Requerido",
      "common.optional": "Opcional",
      "common.backToHome": "Volver al Inicio",
      "common.yes": "Sí",
      "common.no": "No",
      
      // Home Page
      "home.title": "Encuentra tu Auto Perfecto en Costa Rica",
      "home.subtitle": "Explora miles de autos de concesionarios y particulares confiables",
      "home.searchPlaceholder": "Buscar por marca, modelo o palabra clave...",
      "home.browseAll": "Ver Todos los Autos",
      "home.featuredCars": "Autos Destacados", 
      "home.featuredDescription": "Descubre nuestra selección de vehículos de calidad",
      "home.howItWorks": "Cómo Funciona",
      "home.step1": "Buscar y Filtrar",
      "home.step1Desc": "Encuentra autos que coincidan con tus criterios",
      "home.step2": "Contactar Vendedor",
      "home.step2Desc": "Conecta directamente con vendedores verificados",
      "home.step3": "Completar Compra",
      "home.step3Desc": "Finaliza tu compra de auto de forma segura",
      
      // Authentication
      "auth.login": "Iniciar Sesión",
      "auth.signup": "Registrarse",
      "auth.email": "Correo Electrónico",
      "auth.password": "Contraseña",
      "auth.confirmPassword": "Confirmar Contraseña",
      "auth.firstName": "Nombre",
      "auth.lastName": "Apellidos",
      "auth.phone": "Teléfono",
      "auth.role": "Tipo de Cuenta",
      "auth.individual": "Vendedor Particular",
      "auth.agency": "Agencia de Autos",
      "auth.loginSuccess": "¡Bienvenido de vuelta!",
      "auth.signupSuccess": "¡Cuenta creada exitosamente!",
      "auth.loginError": "Credenciales inválidas",
      "auth.signupError": "Error al crear la cuenta",
      "auth.alreadyHaveAccount": "¿Ya tenés una cuenta?",
      "auth.dontHaveAccount": "¿No tenés una cuenta?",
      
      // Agency Signup
      "agency.title": "Información de la Agencia",
      "agency.name": "Nombre de la Agencia",
      "agency.address": "Dirección",
      "agency.provincia": "Provincia",
      "agency.canton": "Cantón",
      "agency.contactEmail": "Correo de Contacto",
      "agency.contactPhone": "Teléfono de Contacto",
      "agency.whatsapp": "Número de WhatsApp",
      "agency.website": "Sitio Web",
      "agency.description": "Descripción",
      "agency.trialInfo": "Prueba gratuita de 30 días, luego ₡10,000/mes",
      "agency.freeTrial": "Prueba Gratuita",
      "agency.trialEnds": "Prueba termina",
      "agency.billingAfterTrial": "Facturación de ₡10,000/mes inicia después de la prueba",
      
      // Dashboard
      "dashboard.welcome": "Bienvenido a tu panel",
      "dashboard.stats": "Tus Estadísticas",
      "dashboard.totalCars": "Total de Autos",
      "dashboard.activeCars": "Anuncios Activos",
      "dashboard.views": "Visualizaciones Totales",
      "dashboard.messages": "Mensajes",
      "dashboard.addNewListing": "Agregar Nuevo Anuncio",
      "dashboard.manageCars": "Administrar tus Autos",
      "dashboard.viewProfile": "Ver Perfil",
      "dashboard.accountSettings": "Configuración de Cuenta",
      "dashboard.quickActions": "Acciones Rápidas",
      "dashboard.quickActionsDesc": "Comienza con tu cuenta de agencia",
      "dashboard.editProfile": "Editar Perfil",
      "dashboard.manageInventory": "Administrar Inventario",
      "dashboard.viewAnalytics": "Ver Estadísticas",
      "dashboard.manageAgencyDesc": "Administre su agencia e inventario",
      "dashboard.manageListingsDesc": "Administre sus anuncios de vehículos",
      "dashboard.agencyProfile": "Perfil de Agencia",
      "dashboard.yourProfile": "Su Perfil",
      "dashboard.inquiries": "Consultas",
      "dashboard.thisMonth": "Este Mes",
      "dashboard.recentActivity": "Actividad Reciente",
      "dashboard.noRecentActivity": "Sin actividad reciente",
      "dashboard.activityDescription": "Sus anuncios y consultas aparecerán aquí",
      
      // Navigation
      "nav.buy": "Comprar",
      "nav.sell": "Vender",
      "nav.finance": "Financiamiento", 
      "nav.about": "Acerca de",
      "nav.profile": "Perfil",
      
      // Search & Sorting
      "common.sortBy": "Ordenar por",
      "sort.priceLowToHigh": "Precio: Menor a Mayor",
      "sort.priceHighToLow": "Precio: Mayor a Menor",
      "sort.yearNewestFirst": "Año: Más Reciente Primero",
      "sort.mileageLowToHigh": "Kilometraje: Menor a Mayor",
      "search.anyMake": "Cualquier Marca",
      "search.anyModel": "Cualquier Modelo",
      "search.anyPrice": "Cualquier Precio",
      "search.anyYear": "Cualquier Año", 
      "search.maxPrice": "Precio Máximo",
      
      // Car Details
      "car.viewDetails": "Ver Detalles",
      "car.miles": "km", 
      "car.notFound": "Vehículo No Encontrado",
      "car.notFoundDesc": "El anuncio que busca no existe o ha sido eliminado.",
      "car.generalInformation": "Información General",
      "car.characteristics": "Características",
      
      // Home Page
      "home.loadMoreCars": "Cargar Más Autos",
      
      // Errors
      "error.failedToLoadCars": "Error al cargar autos. Inténtelo de nuevo más tarde.",
      
      // Fuel Types
      "fuel.gas": "Gasolina",
      "fuel.gasoline": "Gasolina",
      "fuel.diesel": "Diésel",
      "fuel.electric": "Eléctrico",
      "fuel.hybrid": "Híbrido",
      
      // Car Listing Form
      "car.addTitle": "Crear Nuevo Anuncio de Vehículo",
      "car.basicInfo": "Información Básica",
      "car.title": "Título del Anuncio",
      "car.make": "Marca",
      "car.model": "Modelo",
      "car.year": "Año",
      "car.mileage": "Kilometraje",
      "car.condition": "Condición",
      "car.price": "Precio",
      "car.currency": "Moneda",
      "car.description": "Descripción",
      "car.type": "Tipo de Vehículo",
      "car.fuelType": "Tipo de Combustible",
      "car.acceptsTrade": "Recibe",
      "car.acceptsTradeDesc": "Marque si está dispuesto a aceptar otro vehículo como parte de pago",
      "car.features": "Características del Vehículo",
      "car.featuresDesc": "Selecciona todas las características que apliquen a tu vehículo",
      "car.images": "Imágenes y Videos",
      "car.imagesDesc": "Sube hasta 20 imágenes y videos",
      "car.selectMakeFirst": "Selecciona marca primero",
      "car.selectModel": "Selecciona modelo de {{make}}",
      "car.enterModel": "Ingresa modelo de {{make}}",
      "car.modelsNotAvailable": "Base de datos de modelos no disponible para {{make}}. Por favor ingresa manualmente.",
      "car.pleasSelectMake": "Por favor selecciona una marca de auto primero.",
      "car.uploadFiles": "Subir imágenes y videos",
      "car.uploadDesc": "PNG, JPG, MP4 hasta 10MB cada uno. Máximo 20 archivos.",
      "car.chooseFiles": "Elegir Archivos",
      "car.createListing": "Crear Anuncio",
      "car.listingCreated": "¡Anuncio de auto creado exitosamente!",
      "car.listingError": "Error al crear el anuncio",
      
      // Multi-step form
      "steps.basicInfoDesc": "Marca, modelo, año y precio",
      "steps.vehicleDetails": "Detalles del Vehículo",
      "steps.vehicleDetailsDesc": "Descripción y características",
      "steps.uploadImagesDesc": "Agregue fotos de su vehículo",
      "steps.reviewPublish": "Revisar y Publicar",
      "steps.reviewPublishDesc": "Revisión final antes de publicar",
      
      // Form validation
      "validation.completeRequired": "Por favor complete los campos requeridos",
      "validation.fillRequired": "Complete toda la información requerida antes de continuar",
      "validation.invalidDescription": "Descripción Inválida",
      "validation.descriptionSpam": "La descripción no puede contener enlaces, spam o contenido inapropiado", 
      "validation.imagesRequired": "Imágenes Requeridas",
      "validation.uploadOneImage": "Por favor suba al menos una imagen de su auto",
      
      // Contact & Seller
      "seller.agency": "Agencia",
      "seller.individual": "Vendedor Individual",
      "seller.infoNotAvailable": "Información del vendedor no disponible",
      "contact.call": "Llamar",
      "contact.whatsapp": "WhatsApp", 
      "contact.sendEmail": "Enviar Email",
      "contact.viewAgency": "Ver Agencia",
      "safety.title": "Consejo de Seguridad",
      "safety.message": "Siempre verifica la identidad del vendedor y el vehículo antes de realizar cualquier transacción financiera",
      
      // Common navigation
      "common.previous": "Anterior",
      "common.next": "Siguiente",
      
      // Car form additional fields
      "car.selectMake": "Seleccione marca de auto",
      "car.selectCondition": "Seleccione condición",
      "car.enterPrice": "Ingrese precio",
      "car.selectVehicleType": "Seleccione tipo de vehículo",
      "car.selectFuelType": "Seleccione tipo de combustible", 
      "car.publishing": "Publicando...",
      "car.publishListing": "Publicar Anuncio",
      
      // Multi-step form guidance
      "steps.followSteps": "Siga los pasos a continuación para crear su anuncio de auto",
      
      // Form descriptions and placeholders
      "car.descriptionPlaceholder": "Describa la condición, historial y cualquier detalle adicional de su vehículo...",
      "car.imagesUploadDesc": "Suba hasta 10 imágenes de alta calidad de su vehículo",
      "car.dropImages": "Suelte imágenes aquí o haga clic para cargar",
      "car.imageRequirements": "PNG, JPG, JPEG hasta 2MB cada una. Máximo 10 imágenes",
      "car.uploadedImages": "Imágenes Subidas",
      
      // Stats section
      "stats.whyChoose": "¿Por qué elegir MasAutos?",
      "stats.description": "Únase a miles de clientes satisfechos que encontraron su auto perfecto a través de nuestra plataforma",
      
      // Footer section
      "footer.browse": "Navegar",
      "footer.searchCars": "Buscar Autos",
      "footer.advancedSearch": "Búsqueda Avanzada",
      "footer.popularMakes": "Marcas Populares",
      "footer.featuredDealers": "Concesionarios Destacados",
      "footer.sell": "Vender",
      "footer.sellYourCar": "Vender tu Auto",
      "footer.instantValuation": "Valuación Instantánea",
      "footer.sellingTips": "Consejos de Venta",
      "footer.dealerPortal": "Portal de Concesionarios",
      "footer.support": "Soporte",
      "footer.helpCenter": "Centro de Ayuda",
      "footer.contactUs": "Contáctanos",
      "footer.financing": "Financiamiento",
      "footer.warranty": "Garantía",
      "footer.description": "Encuentra tu auto perfecto con confianza. Conectamos compradores y vendedores con vehículos de calidad y precios transparentes.",
      "footer.copyright": "© 2024 MasAutos. Todos los derechos reservados.",
      "footer.privacyPolicy": "Política de Privacidad",
      "footer.termsOfService": "Términos de Servicio",
      "footer.cookiePolicy": "Política de Cookies",
      
      // Car Conditions
      "condition.new": "Nuevo",
      "condition.excellent": "Excelente",
      "condition.likenew": "Como Nuevo",
      "condition.good": "Bueno",
      "condition.fair": "Regular",
      "condition.used": "Usado",
      "condition.damaged": "Dañado",
      
      // Vehicle Types
      "type.suv": "SUV",
      "type.smallsuv": "SUV Pequeño",
      "type.pickup4x4": "Pickup 4x4",
      "type.pickup4x2": "Pickup 4x2",
      "type.hatchback": "Hatchback",
      "type.crossover": "Crossover",
      "type.convertible": "Convertible",
      "type.sedan": "Sedán",
      "type.van": "Van",
      "type.coupe": "Coupé",
      "type.car": "Auto",
      
      // Fuel Types
      "fuel.gas": "Gasolina",
      "fuel.gasoline": "Gasolina",
      "fuel.diesel": "Diésel",
      "fuel.electric": "Eléctrico",
      "fuel.hybrid": "Híbrido",
      
      // Car Features Categories
      "features.safety": "Seguridad",
      "features.comfort": "Comodidad",
      "features.technology": "Tecnología",
      "features.lighting": "Iluminación y Visibilidad",
      "features.performance": "Motor y Rendimiento",
      
      // Car Features
      "feature.powerSteering": "Dirección Hidráulica/Electroasistida",
      "feature.centralLocking": "Cierre central",
      "feature.abs": "Frenos ABS",
      "feature.airbags": "Bolsa de aire",
      "feature.alarm": "Alarma",
      "feature.cruiseControl": "Control crucero",
      "feature.stabilityControl": "Control electrónico de estabilidad",
      "feature.hillDescent": "Control de descenso",
      "feature.parkingSensors": "Sensores de retroceso",
      "feature.frontSensors": "Sensores frontales",
      "feature.backupCamera": "Cámara de retroceso",
      "feature.electricSeats": "Asientos eléctricos",
      "feature.tintedWindows": "Vidrios tintados",
      "feature.electricWindows": "Vidrios eléctricos",
      "feature.airConditioning": "Aire acondicionado",
      "feature.climateControl": "Aire acondicionado climatizado",
      "feature.seatMemory": "Asiento con memoria",
      "feature.multifunctionSteering": "Volante multifuncional",
      "feature.adjustableSteering": "Volante ajustable",
      "feature.rearDefogger": "Desempañador Trasero",
      "feature.sunroof": "Sunroof/techo panorámico",
      "feature.steeringControls": "Control de radio en el volante",
      "feature.usbAux": "Radio con USB/AUX",
      "feature.carplay": "Apple CarPlay",
      "feature.androidAuto": "Android Auto",
      "feature.bluetooth": "Bluetooth",
      "feature.tripComputer": "Computadora de viaje",
      "feature.inspection": "Revisión Técnica al día",
      "feature.electricMirrors": "Espejos eléctricos",
      "feature.foldingMirrors": "Retrovisores auto-retractibles",
      "feature.xenonLights": "Luces de Xenón/Bixenón",
      "feature.alloyWheels": "Aros de lujo",
      "feature.halogen": "Halógenos",
      "feature.rainSensor": "Sensor de lluvia",
      "feature.smartKey": "Llave inteligente/botón de arranque",
      "feature.turbo": "Turbo",
      "feature.dualClutch": "Caja de cambios dual",
      "feature.leatherSeats": "Tapicería de cuero",
      "feature.camera360": "Cámara 360",
      
      // Provinces
      "province.sanJose": "San José",
      "province.alajuela": "Alajuela",
      "province.cartago": "Cartago",
      "province.heredia": "Heredia",
      "province.guanacaste": "Guanacaste",
      "province.puntarenas": "Puntarenas",
      "province.limon": "Limón",
      
      // Error Messages
      "error.required": "Este campo es requerido",
      "error.email": "Por favor ingresa un correo válido",
      "error.minLength": "Mínimo {{count}} caracteres requeridos",
      "error.maxLength": "Máximo {{count}} caracteres permitidos",
      "error.number": "Por favor ingresa un número válido",
      "error.url": "Por favor ingresa una URL válida",
      "error.generic": "Ocurrió un error. Por favor intenta de nuevo.",
      
      // Success Messages
      "success.saved": "Cambios guardados exitosamente",
      "success.deleted": "Eliminado exitosamente",
      "success.created": "Creado exitosamente",
      "success.updated": "Actualizado exitosamente",

      // Seller Information
      "seller.info": "Información del Vendedor",
      "seller.agency": "Agencia",
      "seller.individual": "Vendedor Individual",
      "seller.call": "Llamar",
      "seller.whatsapp": "WhatsApp",
      "seller.email": "Enviar Email",
      "seller.safetyTitle": "Consejo de Seguridad",
      "seller.safetyTip": "Siempre verifica la identidad del vendedor y el vehículo antes de realizar cualquier transacción financiera."
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    lng: 'es', // Default to Spanish for Costa Rica
    fallbackLng: 'en',
    debug: false, // Disable debug mode
    interpolation: {
      escapeValue: false
    },
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage']
    }
  });

export default i18n;