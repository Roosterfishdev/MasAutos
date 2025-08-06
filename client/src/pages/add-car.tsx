import { useState } from 'react';
import { useLocation } from 'wouter';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/useToast';
import { useAuth } from '@/contexts/AuthContext';
import { Car, Upload, X, DollarSign, Loader2, ArrowLeft, ArrowRight, Check, Save, Star } from 'lucide-react';
import { insertCarSchema } from '@shared/schema';
import { apiRequest } from '@/lib/queryClient';
import { z } from 'zod';
import { carMakes, getOrganizedMakes } from '@/lib/car-makes';
import { getModelsByMake, hasModelsForMake } from '@/lib/car-models';
import { getFeaturesByCategory } from '@/lib/car-features';
import { useTranslation } from 'react-i18next';
import Header from '@/components/Header';
import ListingSuccess from '@/components/ListingSuccess';
import { Progress } from '@/components/ui/progress';
import { uploadCarImage } from '@/lib/storage';
import { CurrencyInput } from '@/components/CurrencyInput';

type CarListingData = z.infer<typeof insertCarSchema>;

const getCarConditions = (t: any) => [
  { value: 'damaged', label: 'Chocado' },
  { value: 'regular', label: 'Regular' },
  { value: 'good', label: 'Bueno' },
  { value: 'very good', label: 'Muy bueno' },
  { value: 'excellent', label: 'Excelente' },
  { value: 'like new', label: 'Como nuevo' }
];

const getCarTypes = (t: any) => [
  { value: 'suv', label: t('type.suv') },
  { value: 'small suv', label: t('type.smallsuv') },
  { value: 'pickup 4x4', label: t('type.pickup4x4') },
  { value: 'pickup 4x2', label: t('type.pickup4x2') },
  { value: 'hatchback', label: t('type.hatchback') },
  { value: 'crossover', label: t('type.crossover') },
  { value: 'convertible', label: t('type.convertible') },
  { value: 'sedan', label: t('type.sedan') },
  { value: 'van', label: t('type.van') },
  { value: 'coupe', label: t('type.coupe') }
];

const getFuelTypes = (t: any) => [
  { value: 'gas', label: t('fuel.gas') },
  { value: 'diesel', label: t('fuel.diesel') },
  { value: 'hybrid', label: t('fuel.hybrid') },
  { value: 'electric', label: t('fuel.electric') }
];

const getTransmissionTypes = (t: any) => [
  { value: 'manual', label: t('transmission.manual') },
  { value: 'automatic', label: t('transmission.automatic') }
];

// Content filter function
const containsSpamOrLinks = (text: string): boolean => {
  const linkPattern = /(https?:\/\/|www\.|[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/gi;
  const spamWords = [
    'viagra', 'casino', 'porn', 'sex', 'drugs', 'bitcoin', 'crypto',
    'investment', 'loan', 'credit', 'debt', 'money', 'rich', 'profit',
    'winner', 'congratulations', 'prize', 'lottery', 'inheritance'
  ];

  if (linkPattern.test(text)) {return true;}

  const lowerText = text.toLowerCase();
  return spamWords.some(word => lowerText.includes(word));
};

const getSteps = (t: any) => [
  { id: 1, title: t('car.basicInfo'), description: t('steps.basicInfoDesc') },
  { id: 2, title: t('steps.vehicleDetails'), description: t('steps.vehicleDetailsDesc') },
  { id: 3, title: t('car.images'), description: t('steps.uploadImagesDesc') },
  { id: 4, title: t('steps.reviewPublish'), description: t('steps.reviewPublishDesc') }
];

export default function AddCar() {
  const [, navigate] = useLocation();
  const toast = useToast();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const { t } = useTranslation();

  // Get translated options
  const carConditions = getCarConditions(t);
  const carTypes = getCarTypes(t);
  const fuelTypes = getFuelTypes(t);
  const transmissionTypes = getTransmissionTypes(t);
  const steps = getSteps(t);

  // Multi-step state
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  // Form state
  const [selectedMake, setSelectedMake] = useState('');
  const [showAllMakes, setShowAllMakes] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [createdCar, setCreatedCar] = useState<{ id: string; title: string } | null>(null);

  // Image upload state
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [uploadProgress, setUploadProgress] = useState<Record<string, number>>({});
  const [showAllFeatures, setShowAllFeatures] = useState(false);
  const [selectedCoverImage, setSelectedCoverImage] = useState<number>(0);
  const [selectAllFeatures, setSelectAllFeatures] = useState(false);

  const { popular: popularMakes, others: otherMakes } = getOrganizedMakes();
  const availableModels = selectedMake ? getModelsByMake(selectedMake) : [];
  const hasModels = selectedMake ? hasModelsForMake(selectedMake) : false;

  const form = useForm<CarListingData>({
    resolver: zodResolver(insertCarSchema.extend({
      // Make basic fields required
      make: z.string().min(1, "Make is required"),
      model: z.string().min(1, "Model is required"),
      year: z.number().min(1960, "Year must be 1960 or later").max(2025, "Year cannot be in the future"),
      mileage: z.number().min(0, "Mileage is required"),
      condition: z.string().min(1, "Condition is required"),
      price: z.string().min(1, "Price is required"),
      type: z.string().min(1, "Vehicle type is required"),
      fuelType: z.string().min(1, "Fuel type is required")
    })),
    defaultValues: {
      title: '',
      make: '',
      model: '',
      year: new Date().getFullYear(),
      mileage: 0,
      price: '',
      currency: 'CRC',
      condition: '',
      fuelType: '',
      plateNumber: '',
      transmission: 'manual',
      engineSize: '',
      exteriorColor: '',
      interiorColor: '',
      numberOfPassengers: undefined,
      description: '',
      type: '',
      acceptsTrade: false,
      features: []
    }
  });

  // Upload image to Supabase Storage with fallback for development
  const uploadImageToSupabase = async (file: File, carId: string, index: number): Promise<string> => {
    setUploadProgress(prev => ({ ...prev, [`file_${index}`]: 10 }));

    try {
      // Try to upload to Supabase Storage first
      const result = await uploadCarImage(file, carId);
      setUploadProgress(prev => ({ ...prev, [`file_${index}`]: 50 }));

      // Simulate realistic upload time
      await new Promise(resolve => setTimeout(resolve, 800));
      setUploadProgress(prev => ({ ...prev, [`file_${index}`]: 100 }));

      return result;
    } catch (error) {
      console.log('Supabase upload failed, using local file URL:', error);

      // Fallback: Compress and convert file to data URL for development
      return new Promise((resolve) => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const img = new Image();

        img.onload = () => {
          // Calculate new dimensions (max 800px width/height while maintaining aspect ratio)
          const maxDimension = 800;
          let { width, height } = img;

          if (width > height) {
            if (width > maxDimension) {
              height = (height * maxDimension) / width;
              width = maxDimension;
            }
          } else {
            if (height > maxDimension) {
              width = (width * maxDimension) / height;
              height = maxDimension;
            }
          }

          canvas.width = width;
          canvas.height = height;

          // Draw and compress
          ctx?.drawImage(img, 0, 0, width, height);
          const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.8);

          // Clean up object URL
          URL.revokeObjectURL(img.src);

          setUploadProgress(prev => ({ ...prev, [`file_${index}`]: 100 }));
          resolve(compressedDataUrl);
        };

        // Create object URL to load the image
        img.src = URL.createObjectURL(file);
      });
    }
  };

  const createCarMutation = useMutation({
    mutationFn: async (data: CarListingData & { isDraft?: boolean }) => {
      if (!user) {
        throw new Error('You must be logged in to create a car listing');
      }

      // Auto-generate title and prepare car data
      const title = `${data.year} ${data.make} ${data.model}`;
      const carData = {
        ...data,
        title,
        images: [], // Start with empty images array
        userId: user.id,
        status: data.isDraft ? 'draft' : 'available',
        // Ensure numeric fields are properly typed
        price: parseFloat(data.price || '0'),
        year: parseInt(data.year?.toString() || '0'),
        mileage: parseInt(data.mileage?.toString() || '0')
      };

      const carResponse = await fetch('/api/cars', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(carData)
      });

      if (!carResponse.ok) {
        throw new Error('Failed to create car listing');
      }

      const createdCar = await carResponse.json();
      const carId = createdCar.id;

      // Upload images to Supabase Storage
      const imagePaths: string[] = [];

      if (uploadedFiles.length > 0) {
        for (let i = 0; i < uploadedFiles.length; i++) {
          setUploadProgress(prev => ({ ...prev, [`file_${i}`]: 0 }));

          try {
            const filePath = await uploadImageToSupabase(uploadedFiles[i], carId, i);
            imagePaths.push(filePath);
            setUploadProgress(prev => ({ ...prev, [`file_${i}`]: 100 }));
          } catch (error) {
            setUploadProgress(prev => ({ ...prev, [`file_${i}`]: -1 })); // Error state
            throw error;
          }
        }

        // Reorder images with cover image first
        if (selectedCoverImage > 0 && imagePaths.length > selectedCoverImage) {
          const coverImage = imagePaths[selectedCoverImage];
          imagePaths.splice(selectedCoverImage, 1);
          imagePaths.unshift(coverImage);
        }

        // Update the car with image paths
        const updateResponse = await fetch(`/api/cars/${carId}`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ images: imagePaths })
        });

        if (!updateResponse.ok) {
          throw new Error('Failed to update car with images');
        }

        return await updateResponse.json();
      }

      return createdCar;
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['/api/cars'] });
      if (variables.isDraft) {
        toast.success('Borrador guardado exitosamente');
        navigate('/dashboard');
      } else {
        setCreatedCar({ id: data.id, title: `${data.year} ${data.make} ${data.model}` });
        setShowSuccess(true);
      }
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to create car listing. Please try again.');
    }
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);

    if (uploadedFiles.length + files.length > 10) {
      toast.error('You can upload a maximum of 10 images.');
      return;
    }

    // Validate file sizes (2MB limit for images)
    const invalidFiles = files.filter(file => file.size > 2 * 1024 * 1024);
    if (invalidFiles.length > 0) {
      toast.error('Each image must be under 2MB.');
      return;
    }

    // Only allow images
    const invalidTypes = files.filter(file => !file.type.startsWith('image/'));
    if (invalidTypes.length > 0) {
      toast.error('Only image files are allowed.');
      return;
    }

    const newFiles = [...uploadedFiles, ...files];
    setUploadedFiles(newFiles);

    // Create preview URLs
    const newPreviewUrls = files.map(file => URL.createObjectURL(file));
    setPreviewUrls(prev => [...prev, ...newPreviewUrls]);
  };

  const removeFile = (index: number) => {
    const newFiles = uploadedFiles.filter((_, i) => i !== index);
    const newPreviews = previewUrls.filter((_, i) => i !== index);

    // Revoke the URL to prevent memory leaks
    URL.revokeObjectURL(previewUrls[index]);

    setUploadedFiles(newFiles);
    setPreviewUrls(newPreviews);
  };

  const validateCurrentStep = () => {
    const currentValues = form.getValues();

    switch (currentStep) {
      case 1:
        // Basic Information validation
        return !!(currentValues.make && currentValues.model && currentValues.year &&
                 currentValues.mileage !== undefined && currentValues.price &&
                 currentValues.condition && currentValues.type && currentValues.fuelType);
      case 2:
        // Vehicle Details validation (description is optional)
        return true;
      case 3:
        // Images validation
        return uploadedFiles.length > 0;
      case 4:
        // Review step - all should be validated by now
        return true;
      default:
        return false;
    }
  };

  const nextStep = () => {
    if (validateCurrentStep()) {
      if (!completedSteps.includes(currentStep)) {
        setCompletedSteps(prev => [...prev, currentStep]);
      }
      if (currentStep < 4) {
        setCurrentStep(currentStep + 1);
      }
    } else {
      toast.error(t('validation.fillRequired'));
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const goToStep = (step: number) => {
    if (step <= currentStep || completedSteps.includes(step)) {
      setCurrentStep(step);
    }
  };

  const onSubmit = (data: CarListingData, isDraft = false) => {
    // Validate description for spam/links only for published listings
    if (!isDraft && data.description && containsSpamOrLinks(data.description)) {
      toast.error(t('validation.descriptionSpam'));
      return;
    }

    // For published listings, require at least one image
    if (!isDraft && uploadedFiles.length === 0) {
      toast.error(t('validation.uploadOneImage'));
      return;
    }

    createCarMutation.mutate({ ...data, isDraft });
  };

  if (showSuccess && createdCar) {
    return (
      <ListingSuccess
        carId={createdCar.id}
        carTitle={createdCar.title}
        isOpen={showSuccess}
        onClose={() => setShowSuccess(false)}
      />
    );
  }

  if (!user) {
    navigate('/login');
    return null;
  }

  const renderProgressIndicator = () => (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.id} className="flex flex-col items-center flex-1">
            <div className="flex items-center w-full">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium cursor-pointer transition-colors ${
                  completedSteps.includes(step.id)
                    ? 'bg-green-500 text-white'
                    : currentStep === step.id
                      ? 'bg-[#FF6107] text-white'
                      : currentStep > step.id || completedSteps.includes(step.id)
                        ? 'bg-gray-300 text-gray-600 hover:bg-gray-400'
                        : 'bg-gray-200 text-gray-400'
                }`}
                onClick={() => goToStep(step.id)}
              >
                {completedSteps.includes(step.id) ? <Check className="w-4 h-4" /> : step.id}
              </div>
              {index < steps.length - 1 && (
                <div className={`flex-1 h-0.5 mx-2 ${
                  completedSteps.includes(step.id) || currentStep > step.id
                    ? 'bg-green-500'
                    : 'bg-gray-200'
                }`} />
              )}
            </div>

          </div>
        ))}
      </div>
    </div>
  );

  const renderBasicInformation = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <FormField
          control={form.control}
          name="make"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('car.make')} *</FormLabel>
              <Select
                onValueChange={(value) => {
                  field.onChange(value);
                  setSelectedMake(value);
                  form.setValue('model', '');
                }}
                value={field.value}
              >
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder={t('car.selectMake')} />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="max-h-[300px]">
                  <div className="px-2 py-1.5 text-sm font-semibold text-gray-500">
                    Popular in Costa Rica
                  </div>
                  {popularMakes.map((make) => (
                    <SelectItem key={make} value={make}>
                      {make}
                    </SelectItem>
                  ))}

                  <div className="my-1 h-px bg-gray-200" />

                  {!showAllMakes && (
                    <button
                      type="button"
                      onClick={() => setShowAllMakes(true)}
                      className="w-full px-2 py-1.5 text-left text-sm text-blue-600 hover:bg-gray-100"
                    >
                      Show all manufacturers ({otherMakes.length} more)
                    </button>
                  )}

                  {showAllMakes && (
                    <>
                      <div className="px-2 py-1.5 text-sm font-semibold text-gray-500">
                        All Manufacturers
                      </div>
                      {otherMakes.map((make) => (
                        <SelectItem key={make} value={make}>
                          {make}
                        </SelectItem>
                      ))}
                    </>
                  )}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="model"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('car.model')} *</FormLabel>
              {hasModels ? (
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder={selectedMake ? t('car.selectModel', { make: selectedMake }) : t('car.selectMakeFirst')} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="max-h-[300px]">
                    {availableModels.map((model) => (
                      <SelectItem key={model} value={model}>
                        {model}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <FormControl>
                  <Input
                    placeholder={selectedMake ? t('car.enterModel', { make: selectedMake }) : t('car.selectMakeFirst')}
                    disabled={!selectedMake}
                    {...field}
                  />
                </FormControl>
              )}
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="year"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('car.year')} *</FormLabel>
              <Select onValueChange={(value) => field.onChange(parseInt(value))} value={field.value?.toString()}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar año" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="max-h-[300px]">
                  {Array.from({ length: 2025 - 1960 + 1 }, (_, i) => 2025 - i).map((year) => (
                    <SelectItem key={year} value={year.toString()}>
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          control={form.control}
          name="mileage"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('car.mileage')} (km) *</FormLabel>
              <FormControl>
                <Input
                  type="text"
                  placeholder="e.g., 50000"
                  {...field}
                  value={field.value?.toString() || ''}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '');
                    field.onChange(value ? parseInt(value) : 0);
                  }}
                  style={{
                    WebkitAppearance: 'none',
                    MozAppearance: 'textfield'
                  }}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="condition"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('car.condition')} *</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder={t('car.selectCondition')} />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {carConditions.map((condition) => (
                    <SelectItem key={condition.value} value={condition.value}>
                      {condition.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <FormField
          control={form.control}
          name="price"
          render={({ field }) => (
            <FormItem>
              <CurrencyInput
                value={typeof field.value === 'string' ? parseFloat(field.value) || 0 : 0}
                currency={form.watch('currency') as 'USD' | 'CRC'}
                onValueChange={(value) => field.onChange(value.toString())}
                onCurrencyChange={(currency) => form.setValue('currency', currency)}
                label={`${t('car.price')} *`}
                placeholder={t('car.enterPrice')}
                error={form.formState.errors.price?.message}
              />
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('car.type')} *</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder={t('car.selectVehicleType')} />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {carTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="fuelType"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('car.fuelType')} *</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder={t('car.selectFuelType')} />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {fuelTypes.map((fuel) => (
                    <SelectItem key={fuel.value} value={fuel.value}>
                      {fuel.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      {/* New Additional Basic Information Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          control={form.control}
          name="plateNumber"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('car.plateNumber')}</FormLabel>
              <FormControl>
                <Input
                  placeholder={t('car.plateNumberPlaceholder')}
                  value={field.value || ''}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  name={field.name}
                  ref={field.ref}
                />
              </FormControl>
              <p className="text-xs text-gray-500">{t('car.plateNumberDesc')}</p>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="transmission"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('car.transmission')}</FormLabel>
              <Select onValueChange={field.onChange} value={field.value || ''}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {transmissionTypes.map((transmission) => (
                    <SelectItem key={transmission.value} value={transmission.value}>
                      {transmission.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          control={form.control}
          name="numberOfPassengers"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Número de pasajeros</FormLabel>
              <FormControl>
                <Input
                  type="text"
                  placeholder="e.g., 5"
                  value={field.value?.toString() || ''}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '');
                    field.onChange(value ? parseInt(value) : undefined);
                  }}
                  style={{
                    WebkitAppearance: 'none',
                    MozAppearance: 'textfield'
                  }}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="engineSize"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tamaño de motor</FormLabel>
              <FormControl>
                <div className="relative">
                  <Input
                    placeholder="Ej: 2000"
                    value={field.value?.replace('cc', '').trim() || ''}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, ''); // Only allow numbers
                      field.onChange(value ? `${value}cc` : '');
                    }}
                    onBlur={field.onBlur}
                    name={field.name}
                    ref={field.ref}
                  />
                  <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm pointer-events-none">
                    cc
                  </span>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          control={form.control}
          name="exteriorColor"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('car.exteriorColor')}</FormLabel>
              <Select onValueChange={field.onChange} value={field.value || ''}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar color exterior" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="Amarillo">Amarillo</SelectItem>
                  <SelectItem value="Azul">Azul</SelectItem>
                  <SelectItem value="Azul claro">Azul claro</SelectItem>
                  <SelectItem value="Azul Electrico">Azul Electrico</SelectItem>
                  <SelectItem value="Azul marino">Azul marino</SelectItem>
                  <SelectItem value="Beige">Beige</SelectItem>
                  <SelectItem value="Blanco">Blanco</SelectItem>
                  <SelectItem value="Blanco perlado">Blanco perlado</SelectItem>
                  <SelectItem value="Bronce">Bronce</SelectItem>
                  <SelectItem value="Café">Café</SelectItem>
                  <SelectItem value="Champagne">Champagne</SelectItem>
                  <SelectItem value="Cobre">Cobre</SelectItem>
                  <SelectItem value="Gris grafito">Gris grafito</SelectItem>
                  <SelectItem value="Gris oscuro">Gris oscuro</SelectItem>
                  <SelectItem value="Gris plomo">Gris plomo</SelectItem>
                  <SelectItem value="Gris Ratón">Gris Ratón</SelectItem>
                  <SelectItem value="Negro">Negro</SelectItem>
                  <SelectItem value="Negro metálico">Negro metálico</SelectItem>
                  <SelectItem value="Naranja">Naranja</SelectItem>
                  <SelectItem value="Naranja Imperial">Naranja Imperial</SelectItem>
                  <SelectItem value="Plateado">Plateado</SelectItem>
                  <SelectItem value="Rojo">Rojo</SelectItem>
                  <SelectItem value="Verde">Verde</SelectItem>
                  <SelectItem value="Verde esmeralda">Verde esmeralda</SelectItem>
                  <SelectItem value="Verde oliva">Verde oliva</SelectItem>
                  <SelectItem value="Vino">Vino</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="interiorColor"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('car.interiorColor')}</FormLabel>
              <Select onValueChange={field.onChange} value={field.value || ''}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar color interior" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="Azul oscuro">Azul oscuro</SelectItem>
                  <SelectItem value="Beige">Beige</SelectItem>
                  <SelectItem value="Blanco">Blanco</SelectItem>
                  <SelectItem value="Café">Café</SelectItem>
                  <SelectItem value="Café claro">Café claro</SelectItem>
                  <SelectItem value="Café Oscuro">Café Oscuro</SelectItem>
                  <SelectItem value="Chocolate">Chocolate</SelectItem>
                  <SelectItem value="Gris claro">Gris claro</SelectItem>
                  <SelectItem value="Gris oscuro">Gris oscuro</SelectItem>
                  <SelectItem value="Negro">Negro</SelectItem>
                  <SelectItem value="Rojo">Rojo</SelectItem>
                  <SelectItem value="Verde">Verde</SelectItem>
                  <SelectItem value="Vino">Vino</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </div>
  );

  const renderVehicleDetails = () => {
    const featureCategories = getFeaturesByCategory();

    return (
      <div className="space-y-6">
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('car.description')}</FormLabel>
              <FormControl>
                <Textarea
                  placeholder={t('car.descriptionPlaceholder')}
                  className="min-h-[120px]"
                  value={field.value || ''}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  name={field.name}
                  ref={field.ref}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div>
          <div className="flex items-center justify-between mb-4">
            <FormLabel className="text-base font-semibold">{t('car.features')}</FormLabel>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                const allFeatures = Object.values(featureCategories).flat();
                const currentFeatures = form.getValues('features') || [];
                
                if (selectAllFeatures) {
                  // Deselect all
                  form.setValue('features', []);
                  setSelectAllFeatures(false);
                } else {
                  // Select all
                  form.setValue('features', allFeatures);
                  setSelectAllFeatures(true);
                }
              }}
            >
              {selectAllFeatures ? 'Deseleccionar todo' : 'Seleccionar todo'}
            </Button>
          </div>
          <p className="text-sm text-gray-600 mb-4">{t('car.featuresDesc')}</p>

          {Object.entries(featureCategories).map(([category, features]) => (
            <div key={category} className="mb-6">
              <h4 className="font-medium text-gray-900 mb-3 capitalize">
                {category.replace(/([A-Z])/g, ' $1').trim()}
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {features.map((feature) => (
                  <FormField
                    key={feature}
                    control={form.control}
                    name="features"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center space-x-2 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value?.includes(feature)}
                            onCheckedChange={(checked) => {
                              const currentFeatures = field.value || [];
                              if (checked) {
                                field.onChange([...currentFeatures, feature]);
                              } else {
                                field.onChange(currentFeatures.filter((f) => f !== feature));
                              }
                            }}
                          />
                        </FormControl>
                        <FormLabel className="text-sm font-normal cursor-pointer">
                          {feature}
                        </FormLabel>
                      </FormItem>
                    )}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderImageUpload = () => (
    <div className="space-y-6">
      <div>
        <FormLabel className="text-base font-semibold">{t('car.images')}</FormLabel>
        <p className="text-sm text-gray-600 mb-4">{t('car.imagesUploadDesc')}</p>

        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
          <div className="text-center">
            <Upload className="mx-auto h-12 w-12 text-gray-400" />
            <div className="mt-4">
              <label htmlFor="file-upload" className="cursor-pointer">
                <span className="mt-2 block text-sm font-medium text-gray-900">
                  {t('car.dropImages')}
                </span>
                <input
                  id="file-upload"
                  type="file"
                  multiple
                  accept="image/*"
                  className="sr-only"
                  onChange={handleFileUpload}
                />
              </label>
              <p className="mt-1 text-xs text-gray-500">
                {t('car.imageRequirements')}
              </p>
            </div>
          </div>
        </div>

        {uploadedFiles.length > 0 && (
          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-medium text-gray-900">
                {t('car.uploadedImages')} ({uploadedFiles.length}/10)
              </h4>
              <p className="text-sm text-gray-600">Selecciona la imagen principal</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {previewUrls.map((url, index) => (
                <div key={index} className="relative group">
                  <div 
                    className={`relative cursor-pointer ${
                      selectedCoverImage === index ? 'ring-2 ring-[#FF6107] ring-offset-2' : ''
                    }`}
                    onClick={() => setSelectedCoverImage(index)}
                  >
                    <img
                      src={url}
                      alt={`Preview ${index + 1}`}
                      className="w-full h-32 object-cover rounded-lg border border-gray-200"
                    />
                    {selectedCoverImage === index && (
                      <div className="absolute top-2 left-2 bg-[#FF6107] text-white rounded-full p-1">
                        <Star className="w-4 h-4 fill-current" />
                      </div>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFile(index);
                      // Update selected cover image if we removed the current cover
                      if (selectedCoverImage === index) {
                        setSelectedCoverImage(0);
                      } else if (selectedCoverImage > index) {
                        setSelectedCoverImage(selectedCoverImage - 1);
                      }
                    }}
                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  {uploadProgress[`file_${index}`] !== undefined && uploadProgress[`file_${index}`] < 100 && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 rounded-lg flex items-center justify-center">
                      <div className="text-white text-sm">
                        {uploadProgress[`file_${index}`] === -1 ? 'Error' : `${uploadProgress[`file_${index}`]}%`}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderReviewAndPublish = () => {
    const formData = form.getValues();

    return (
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Review Your Listing</h3>
          <p className="text-sm text-gray-600 mb-6">Please review all information before publishing your listing.</p>
        </div>

        <div className="bg-gray-50 rounded-lg p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium text-gray-900">Vehicle Information</h4>
              <p className="text-sm text-gray-600">
                {formData.year} {formData.make} {formData.model}
              </p>
              <p className="text-sm text-gray-600">
                {formData.mileage?.toLocaleString()} km • {formData.condition} • {formData.fuelType}
              </p>
              <p className="text-sm text-gray-600">Type: {formData.type}</p>
              {formData.transmission && (
                <p className="text-sm text-gray-600">Transmission: {formData.transmission}</p>
              )}
              {formData.engineSize && (
                <p className="text-sm text-gray-600">Engine: {formData.engineSize}</p>
              )}
              {formData.plateNumber && (
                <p className="text-sm text-gray-600">Plate: ***{formData.plateNumber.slice(-1)}</p>
              )}
              {(formData.exteriorColor || formData.interiorColor) && (
                <p className="text-sm text-gray-600">
                  Colors: {[formData.exteriorColor, formData.interiorColor].filter(Boolean).join(' / ')}
                </p>
              )}
            </div>

            <div>
              <h4 className="font-medium text-gray-900">Price</h4>
              <p className="text-lg font-bold text-[#FF6107]">
                {formData.currency === 'USD' ? '$' : '₡'}{formData.price}
              </p>
            </div>
          </div>

          {formData.description && formData.description.trim().length > 0 && (
            <div>
              <h4 className="font-medium text-gray-900">Description</h4>
              <p className="text-sm text-gray-600">{formData.description}</p>
            </div>
          )}

          {formData.features && formData.features.length > 0 && (
            <div>
              <h4 className="font-medium text-gray-900">Features ({formData.features.length})</h4>
              <div className="flex flex-wrap gap-2 mt-2">
                {(showAllFeatures ? formData.features : formData.features.slice(0, 6)).map((feature, index) => (
                  <span key={index} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                    {feature}
                  </span>
                ))}
                {formData.features.length > 6 && !showAllFeatures && (
                  <button
                    type="button"
                    onClick={() => setShowAllFeatures(true)}
                    className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded hover:bg-gray-200 cursor-pointer"
                  >
                    +{formData.features.length - 6} more
                  </button>
                )}
                {showAllFeatures && formData.features.length > 6 && (
                  <button
                    type="button"
                    onClick={() => setShowAllFeatures(false)}
                    className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded hover:bg-gray-200 cursor-pointer"
                  >
                    Show less
                  </button>
                )}
              </div>
            </div>
          )}

          <div>
            <h4 className="font-medium text-gray-900">Images</h4>
            <p className="text-sm text-gray-600">{uploadedFiles.length} images uploaded</p>
            {previewUrls.length > 0 && (
              <div className="grid grid-cols-4 gap-2 mt-2">
                {previewUrls.slice(0, 4).map((url, index) => (
                  <img
                    key={index}
                    src={url}
                    alt={`Preview ${index + 1}`}
                    className="w-full h-16 object-cover rounded border"
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-medium text-blue-900">Ready to Publish?</h4>
          <p className="text-sm text-blue-700 mt-1">
            Your listing will be visible to all users immediately after publishing.
            You can edit or remove it later from your dashboard.
          </p>
        </div>
      </div>
    );
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return renderBasicInformation();
      case 2:
        return renderVehicleDetails();
      case 3:
        return renderImageUpload();
      case 4:
        return renderReviewAndPublish();
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">{t('car.createListing')}</h1>
            <p className="text-gray-600">{t('steps.followSteps')}</p>
          </div>

          {renderProgressIndicator()}

          <Card>
            <CardHeader>
              <CardTitle>{steps[currentStep - 1].title}</CardTitle>
              <CardDescription>{steps[currentStep - 1].description}</CardDescription>
            </CardHeader>

            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit((data) => onSubmit(data, false))} className="space-y-6">
                  {renderStepContent()}

                  <div className="flex justify-between pt-6 border-t">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={prevStep}
                      disabled={currentStep === 1}
                      className="flex items-center gap-2"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      {t('common.previous')}
                    </Button>

                    {currentStep < 4 ? (
                      <Button
                        type="button"
                        onClick={nextStep}
                        className="flex items-center gap-2 bg-[#FF6107] hover:bg-[#E55506]"
                      >
                        {t('common.next')}
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    ) : (
                      <div className="flex gap-3">
                        <Button
                          type="button"
                          variant="outline"
                          disabled={createCarMutation.isPending}
                          className="flex items-center gap-2"
                          onClick={() => {
                            const formData = form.getValues();
                            onSubmit(formData, true); // Save as draft
                          }}
                        >
                          {createCarMutation.isPending ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              Guardando...
                            </>
                          ) : (
                            <>
                              <Save className="w-4 h-4" />
                              Guardar como borrador
                            </>
                          )}
                        </Button>
                        
                        <Button
                          type="submit"
                          disabled={createCarMutation.isPending || !validateCurrentStep()}
                          className="flex items-center gap-2 bg-[#FF6107] hover:bg-[#E55506] disabled:opacity-50"
                          onClick={() => {
                            // Additional validation before submission
                            if (validateCurrentStep()) {
                              const formData = form.getValues();
                              onSubmit(formData, false); // Publish listing
                            }
                          }}
                        >
                          {createCarMutation.isPending ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              {t('car.publishing')}
                            </>
                          ) : (
                            <>
                              {t('car.publishListing')}
                              <Upload className="w-4 h-4" />
                            </>
                          )}
                        </Button>
                      </div>
                    )}
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}