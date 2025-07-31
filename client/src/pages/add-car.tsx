import { useState } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { Car, Upload, X, DollarSign, Loader2 } from "lucide-react";
import { carListingSchema } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { carMakes, getOrganizedMakes } from "@/lib/car-makes";
import { getModelsByMake, hasModelsForMake } from "@/lib/car-models";
import { getFeaturesByCategory } from "@/lib/car-features";
import { useTranslation } from "react-i18next";
import Header from "@/components/Header";
import ListingSuccess from "@/components/ListingSuccess";
import { Progress } from "@/components/ui/progress";
import { uploadCarImage } from "@/lib/storage";
import type { z } from "zod";

type CarListingData = z.infer<typeof carListingSchema>;

const carConditions = [
  { value: "new", label: "New" },
  { value: "like new", label: "Like New" },
  { value: "used", label: "Used" },
  { value: "damaged", label: "Damaged" }
];

const carTypes = [
  { value: "suv", label: "SUV" },
  { value: "small suv", label: "Small SUV" },
  { value: "pickup 4x4", label: "Pickup 4x4" },
  { value: "pickup 4x2", label: "Pickup 4x2" },
  { value: "hatchback", label: "Hatchback" },
  { value: "crossover", label: "Crossover" },
  { value: "convertible", label: "Convertible" },
  { value: "sedan", label: "Sedan" },
  { value: "van", label: "Van" },
  { value: "coupe", label: "Coupe" }
];

const fuelTypes = [
  { value: "gas", label: "Gasoline" },
  { value: "diesel", label: "Diesel" },
  { value: "hybrid", label: "Hybrid" },
  { value: "electric", label: "Electric" }
];

// Content filter function
const containsSpamOrLinks = (text: string): boolean => {
  const linkPattern = /(https?:\/\/|www\.|[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/gi;
  const spamWords = [
    'viagra', 'casino', 'porn', 'sex', 'drugs', 'bitcoin', 'crypto',
    'investment', 'loan', 'credit', 'debt', 'money', 'rich', 'profit',
    'winner', 'congratulations', 'prize', 'lottery', 'inheritance'
  ];
  
  if (linkPattern.test(text)) return true;
  
  const lowerText = text.toLowerCase();
  return spamWords.some(word => lowerText.includes(word));
};

export default function AddCar() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const { t } = useTranslation();
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [uploadProgress, setUploadProgress] = useState<{ [key: string]: number }>({});
  const [showAllMakes, setShowAllMakes] = useState(false);
  const [selectedMake, setSelectedMake] = useState<string>("");
  const [createdCar, setCreatedCar] = useState<{ id: string; title: string } | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const { popular: popularMakes, others: otherMakes } = getOrganizedMakes();
  const availableModels = selectedMake ? getModelsByMake(selectedMake) : [];
  const hasModels = selectedMake ? hasModelsForMake(selectedMake) : false;
  const featureCategories = getFeaturesByCategory();

  const form = useForm<CarListingData>({
    resolver: zodResolver(carListingSchema),
    defaultValues: {
      title: "",
      make: "",
      model: "",
      year: new Date().getFullYear(),
      mileage: 0,
      condition: "used",
      price: 0,
      currency: "CRC",
      description: "",
      type: "sedan",
      acceptsTrade: false,
      fuelType: "gas",
      images: [],
      videos: [],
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
    mutationFn: async (data: CarListingData) => {
      if (!user) {
        throw new Error("You must be logged in to create a car listing");
      }

      // First create the car record to get an ID
      const carData = {
        ...data,
        images: [], // Start with empty images array
        userId: user.id
      };

      const carResponse = await fetch("/api/cars", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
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

        // Update the car with image paths
        const updateResponse = await fetch(`/api/cars/${carId}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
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
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/cars"] });
      setCreatedCar({ id: data.id, title: data.title });
      setShowSuccess(true);
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create car listing. Please try again.",
        variant: "destructive"
      });
    }
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    
    if (uploadedFiles.length + files.length > 10) {
      toast({
        title: "Too many files",
        description: "You can upload a maximum of 10 images.",
        variant: "destructive"
      });
      return;
    }

    // Validate file sizes (2MB limit for images)
    const invalidFiles = files.filter(file => file.size > 2 * 1024 * 1024);
    if (invalidFiles.length > 0) {
      toast({
        title: "File too large",
        description: "Each image must be under 2MB.",
        variant: "destructive"
      });
      return;
    }

    // Only allow images
    const invalidTypes = files.filter(file => !file.type.startsWith('image/'));
    if (invalidTypes.length > 0) {
      toast({
        title: "Invalid file type",
        description: "Only image files are allowed.",
        variant: "destructive"
      });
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

  const onSubmit = (data: CarListingData) => {
    // Validate description for spam/links
    if (data.description && containsSpamOrLinks(data.description)) {
      toast({
        title: "Invalid Description",
        description: "Description cannot contain links, spam, or inappropriate content.",
        variant: "destructive"
      });
      return;
    }

    if (uploadedFiles.length === 0) {
      toast({
        title: "Images Required",
        description: "Please upload at least one image of your car.",
        variant: "destructive"
      });
      return;
    }

    createCarMutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Card>
          <CardHeader>
            <div className="flex items-center space-x-2">
              <Car className="h-6 w-6 text-[#FF6107]" />
              <CardTitle className="text-2xl">{t('car.addTitle')}</CardTitle>
            </div>
            <CardDescription>
              Create a detailed listing for your vehicle. All fields marked with * are required.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* Basic Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">{t('car.basicInfo')}</h3>
                  
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t('car.title')} *</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="e.g., 2020 Toyota Corolla - Excellent Condition"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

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
                              // Reset model when make changes
                              form.setValue("model", "");
                            }} 
                            value={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select car make" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="max-h-[300px]">
                              {/* Popular makes in Costa Rica */}
                              <div className="px-2 py-1.5 text-sm font-semibold text-gray-500">
                                Popular in Costa Rica
                              </div>
                              {popularMakes.map((make) => (
                                <SelectItem key={make} value={make}>
                                  {make}
                                </SelectItem>
                              ))}
                              
                              {/* Separator */}
                              <div className="my-1 h-px bg-gray-200" />
                              
                              {/* Button to show all makes */}
                              {!showAllMakes && (
                                <button
                                  type="button"
                                  onClick={() => setShowAllMakes(true)}
                                  className="w-full px-2 py-1.5 text-left text-sm text-blue-600 hover:bg-gray-100"
                                >
                                  Show all manufacturers ({otherMakes.length} more)
                                </button>
                              )}
                              
                              {/* All other makes */}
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
                          <FormLabel>Model *</FormLabel>
                          {hasModels ? (
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder={selectedMake ? `Select ${selectedMake} model` : "Select make first"} />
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
                                placeholder={selectedMake ? `Enter ${selectedMake} model` : "Select make first"} 
                                disabled={!selectedMake}
                                {...field} 
                              />
                            </FormControl>
                          )}
                          {selectedMake && !hasModels && (
                            <p className="text-sm text-muted-foreground">
                              Models database not available for {selectedMake}. Please enter manually.
                            </p>
                          )}
                          {!selectedMake && (
                            <p className="text-sm text-muted-foreground">
                              Please select a car make first.
                            </p>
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
                          <FormLabel>Year *</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              min="1900" 
                              max={new Date().getFullYear() + 1}
                              {...field}
                              onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                            />
                          </FormControl>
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
                          <FormLabel>Mileage (km) *</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              min="0"
                              placeholder="50000"
                              {...field}
                              onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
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
                          <FormLabel>Condition *</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select condition" />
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
                </div>

                {/* Pricing */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Pricing</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="price"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Price *</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <DollarSign className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                              <Input 
                                type="number" 
                                min="0"
                                step="0.01"
                                className="pl-10"
                                placeholder="15000000"
                                {...field}
                                onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                              />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="currency"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Currency *</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="CRC">₡ Costa Rican Colón (CRC)</SelectItem>
                              <SelectItem value="USD">$ US Dollar (USD)</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {/* Vehicle Details */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Vehicle Details</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="type"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Vehicle Type *</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select vehicle type" />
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
                          <FormLabel>Fuel Type *</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select fuel type" />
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

                  <FormField
                    control={form.control}
                    name="acceptsTrade"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>
                            Accepts Trade
                          </FormLabel>
                          <p className="text-sm text-muted-foreground">
                            Check this if you're willing to accept another vehicle as part of the payment
                          </p>
                        </div>
                      </FormItem>
                    )}
                  />
                </div>

                {/* Features Section */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Características del Vehículo</h3>
                  
                  <FormField
                    control={form.control}
                    name="features"
                    render={({ field }) => (
                      <FormItem>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 border rounded-lg p-4 bg-gray-50">
                          {Object.entries(featureCategories).map(([category, features]) => (
                            <div key={category} className="space-y-3">
                              <h4 className="font-semibold text-sm text-blue-700 border-b border-blue-200 pb-1">
                                {category}
                              </h4>
                              <div className="space-y-2">
                                {features.map((feature) => (
                                  <div key={feature} className="flex items-center space-x-2">
                                    <Checkbox
                                      id={feature}
                                      checked={field.value?.includes(feature) || false}
                                      onCheckedChange={(checked) => {
                                        const currentFeatures = field.value || [];
                                        if (checked) {
                                          field.onChange([...currentFeatures, feature]);
                                        } else {
                                          field.onChange(currentFeatures.filter(f => f !== feature));
                                        }
                                      }}
                                    />
                                    <label
                                      htmlFor={feature}
                                      className="text-sm leading-none cursor-pointer hover:text-blue-600"
                                    >
                                      {feature}
                                    </label>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Seleccione todas las características que apliquen a su vehículo
                        </p>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Description */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Description</h3>
                  
                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Description</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Describe your vehicle's features, condition, maintenance history, etc. Please do not include contact information or external links."
                            className="min-h-[120px]"
                            {...field} 
                          />
                        </FormControl>
                        <p className="text-sm text-muted-foreground">
                          Links and spam content are not allowed and will prevent submission.
                        </p>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* File Upload */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Images & Videos</h3>
                  
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
                    <div className="text-center">
                      <Upload className="mx-auto h-12 w-12 text-gray-400" />
                      <div className="mt-4">
                        <label htmlFor="file-upload" className="cursor-pointer">
                          <span className="mt-2 block text-sm font-medium text-gray-900">
                            Upload images
                          </span>
                          <span className="mt-1 block text-sm text-gray-500">
                            JPG, PNG up to 2MB each. Maximum 10 images.
                          </span>
                        </label>
                        <input
                          id="file-upload"
                          name="file-upload"
                          type="file"
                          multiple
                          accept="image/*"
                          className="sr-only"
                          onChange={handleFileUpload}
                        />
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        className="mt-4"
                        onClick={() => document.getElementById('file-upload')?.click()}
                      >
                        Choose Files
                      </Button>
                    </div>
                  </div>

                  {/* File Previews */}
                  {previewUrls.length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {previewUrls.map((url, index) => (
                        <div key={index} className="relative group">
                          <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                            <img 
                              src={url} 
                              alt={`Preview ${index + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          {/* Upload Progress */}
                          {uploadProgress[`file_${index}`] !== undefined && uploadProgress[`file_${index}`] < 100 && uploadProgress[`file_${index}`] !== -1 && (
                            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                              <div className="text-white text-sm">
                                {uploadProgress[`file_${index}`] === 0 ? (
                                  <Loader2 className="h-6 w-6 animate-spin" />
                                ) : (
                                  <div className="text-center">
                                    <div className="mb-2">{uploadProgress[`file_${index}`]}%</div>
                                    <Progress value={uploadProgress[`file_${index}`]} className="w-20" />
                                  </div>
                                )}
                              </div>
                            </div>
                          )}
                          {/* Error State */}
                          {uploadProgress[`file_${index}`] === -1 && (
                            <div className="absolute inset-0 bg-red-500 bg-opacity-50 flex items-center justify-center">
                              <div className="text-white text-sm">Failed</div>
                            </div>
                          )}
                          <button
                            type="button"
                            onClick={() => removeFile(index)}
                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Submit */}
                <div className="flex justify-end space-x-4 pt-6 border-t">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate("/dashboard")}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={createCarMutation.isPending}
                    className="bg-[#FF6107] hover:bg-[#E55A06] text-white"
                  >
                    {createCarMutation.isPending ? (
                      <div className="flex items-center">
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Uploading Images...
                      </div>
                    ) : (
                      "Create Listing"
                    )}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>

      {/* Success Dialog */}
      {createdCar && (
        <ListingSuccess
          carId={createdCar.id}
          carTitle={createdCar.title}
          isOpen={showSuccess}
          onClose={() => setShowSuccess(false)}
        />
      )}
    </div>
  );
}