# Translation Quality Control Guide

## How the Translation System Works

Your CarMarket app uses **100% manual translations** - no AI or automatic translation involved. Here's how to ensure flawless translations:

### 1. Manual Control System
- All translations are in `client/src/i18n/index.ts`
- Each text has a unique key: `"car.make": "Make"` (English) → `"car.make": "Marca"` (Spanish)
- You control every single word manually

### 2. Translation Quality Checklist

**For Professional Costa Rican Spanish:**
- Use formal language for business contexts
- Include local automotive terminology
- Consider Costa Rican cultural context
- Review car-specific terms (transmisión, kilometraje, etc.)

### 3. Key Areas to Review

**Critical Business Terms:**
- `"car.price"` → "Precio" (not "Costo")
- `"car.mileage"` → "Kilometraje" (Costa Rican standard)
- `"car.condition"` → "Condición" 
- `"agency.trialInfo"` → "Prueba gratuita de 30 días, luego ₡10,000/mes"

**Action Items:**
- `"common.submit"` → "Enviar" or "Confirmar"
- `"common.save"` → "Guardar"
- `"common.cancel"` → "Cancelar"

### 4. Testing Translations
1. Switch language using the globe icon in header
2. Navigate through each page/form
3. Check all buttons, labels, error messages
4. Verify automotive terminology makes sense

### 5. Adding New Translations
When adding new features:
1. Add English key first: `"newFeature.title": "New Feature"`
2. Add Spanish equivalent: `"newFeature.title": "Nueva Característica"`
3. Test both languages immediately

### 6. Common Costa Rican Automotive Terms
- Pickup → Pickup (commonly used as-is)
- SUV → SUV or Vehículo Utilitario Deportivo
- Hatchback → Hatchback
- Sedan → Sedán
- Convertible → Convertible or Descapotable

## Current Translation Status
- ✅ Navigation & Common Terms
- ✅ Authentication System
- ✅ Car Listing Forms
- ✅ Dashboard Interface
- ⚠️ Some automotive features may need review
- ⚠️ Error messages could be more natural

## Recommendation
Review the Spanish translations in `client/src/i18n/index.ts` line by line, focusing on:
1. Natural Costa Rican Spanish phrasing
2. Professional automotive terminology
3. User-friendly error messages
4. Consistent tone throughout