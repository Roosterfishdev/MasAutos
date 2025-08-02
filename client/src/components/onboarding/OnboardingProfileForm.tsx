import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { Camera, Upload } from "lucide-react";
import { useTranslation } from "react-i18next";
import { provincias, getCantonesByProvincia } from "@/lib/costa-rica-locations";
import type { UserRole } from "@/pages/onboarding";

// Individual profile schema
const individualProfileSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  cedula: z.string().min(1, "ID number is required"),
  whatsapp: z.string().optional(),
  profilePicture: z.any().optional(),
});

// Agency profile schema
const agencyProfileSchema = z.object({
  firstName: z.string().min(1, "Manager first name is required"),
  lastName: z.string().min(1, "Manager last name is required"),
  cedula: z.string().min(1, "Manager ID number is required"),
  agencyName: z.string().min(1, "Agency name is required"),
  description: z.string().optional(),
  whatsapp: z.string().min(1, "WhatsApp is required"),
  email: z.string().email("Valid email is required"),
  provincia: z.string().min(1, "Province is required"),
  canton: z.string().min(1, "Canton is required"),
  logo: z.any().optional(),
});

type IndividualProfileData = z.infer<typeof individualProfileSchema>;
type AgencyProfileData = z.infer<typeof agencyProfileSchema>;

interface OnboardingProfileFormProps {
  role: UserRole;
  onComplete: () => void;
  onBack: () => void;
}

export default function OnboardingProfileForm({ role, onComplete, onBack }: OnboardingProfileFormProps) {
  const { t } = useTranslation();
  const { toast } = useToast();
  const { user, refreshUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [selectedProvincia, setSelectedProvincia] = useState<string>("");
  const [profileImage, setProfileImage] = useState<File | null>(null);
  const [profileImagePreview, setProfileImagePreview] = useState<string>("");

  const schema = role === 'individual' ? individualProfileSchema : agencyProfileSchema;
  
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: role === 'individual' 
      ? {
          firstName: "",
          lastName: "",
          cedula: "",
          whatsapp: "",
        }
      : {
          firstName: "",
          lastName: "",
          cedula: "",
          agencyName: "",
          description: "",
          whatsapp: "",
          email: user?.email || "",
          provincia: "",
          canton: "",
        }
  });

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setProfileImage(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (data: IndividualProfileData | AgencyProfileData) => {
    if (!user) return;
    
    setLoading(true);
    try {
      // Prepare user profile data
      const userProfileData = {
        id: user.id,
        email: user.email,
        role,
        firstName: data.firstName,
        lastName: data.lastName,
        phone: data.whatsapp || undefined,
      };

      // Prepare agency data if role is agency
      let agencyData = null;
      if (role === 'agency') {
        const agencyFormData = data as AgencyProfileData;
        agencyData = {
          name: agencyFormData.agencyName,
          contactEmail: agencyFormData.email,
          whatsapp: agencyFormData.whatsapp,
          provincia: agencyFormData.provincia,
          canton: agencyFormData.canton,
          description: agencyFormData.description || undefined,
        };
      }

      // Submit to backend
      const response = await fetch('/api/auth/profile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...userProfileData, agencyData }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to create profile');
      }

      toast({
        title: t('onboarding.profileCreated'),
        description: t('onboarding.profileCreatedDesc'),
      });

      // Navigate to dashboard and force a page reload to ensure fresh user data
      console.log('Profile created successfully, navigating to dashboard');
      onComplete();
    } catch (error: any) {
      toast({
        title: t('onboarding.profileError'),
        description: error.message || t('onboarding.profileErrorDesc'),
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const availableCantones = selectedProvincia ? getCantonesByProvincia(selectedProvincia) : [];

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {role === 'individual' 
            ? t('onboarding.individualProfile') 
            : t('onboarding.agencyProfile')
          }
        </CardTitle>
        <p className="text-gray-600">
          {role === 'individual' 
            ? t('onboarding.individualProfileDesc') 
            : t('onboarding.agencyProfileDesc')
          }
        </p>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Profile Picture/Logo Upload */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center border-2 border-dashed border-gray-300 overflow-hidden">
                  {profileImagePreview ? (
                    <img src={profileImagePreview} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <Camera className="w-8 h-8 text-gray-400" />
                  )}
                </div>
                <label htmlFor="image-upload" className="absolute bottom-0 right-0 bg-orange-primary text-white rounded-full p-2 cursor-pointer hover:bg-orange-600">
                  <Upload className="w-4 h-4" />
                </label>
                <input
                  id="image-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>
            </div>

            {/* Manager/Owner Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      {role === 'individual' 
                        ? t('onboarding.firstName') 
                        : t('onboarding.managerFirstName')
                      } *
                    </FormLabel>
                    <FormControl>
                      <Input placeholder={t('onboarding.firstNamePlaceholder')} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="lastName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      {role === 'individual' 
                        ? t('onboarding.lastName') 
                        : t('onboarding.managerLastName')
                      } *
                    </FormLabel>
                    <FormControl>
                      <Input placeholder={t('onboarding.lastNamePlaceholder')} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="cedula"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('onboarding.idNumber')} *</FormLabel>
                    <FormControl>
                      <Input placeholder={t('onboarding.idNumberPlaceholder')} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="whatsapp"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      WhatsApp {role === 'agency' ? '*' : `(${t('common.optional')})`}
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="8888-8888" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Agency-specific fields */}
            {role === 'agency' && (
              <>
                <FormField
                  control={form.control}
                  name="agencyName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('onboarding.agencyName')} *</FormLabel>
                      <FormControl>
                        <Input placeholder={t('onboarding.agencyNamePlaceholder')} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('onboarding.contactEmail')} *</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder={t('onboarding.contactEmailPlaceholder')} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="provincia"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t('onboarding.provincia')} *</FormLabel>
                        <Select
                          onValueChange={(value) => {
                            field.onChange(value);
                            setSelectedProvincia(value);
                            form.setValue("canton", "");
                          }}
                          value={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder={t('onboarding.selectProvincia')} />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {provincias.map((provincia) => (
                              <SelectItem key={provincia} value={provincia}>
                                {provincia}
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
                    name="canton"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t('onboarding.canton')} *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder={t('onboarding.selectCanton')} />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {availableCantones.map((canton) => (
                              <SelectItem key={canton} value={canton}>
                                {canton}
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
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('onboarding.aboutAgency')} ({t('common.optional')})</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder={t('onboarding.aboutAgencyPlaceholder')} 
                          className="min-h-[80px]" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </>
            )}

            {/* Action Buttons */}
            <div className="flex justify-between pt-6">
              <Button type="button" variant="outline" onClick={onBack}>
                {t('common.back')}
              </Button>
              <Button
                type="submit"
                className="bg-orange-primary text-white hover:bg-orange-600"
                disabled={loading}
              >
                {loading ? t('common.loading') : t('onboarding.createProfile')}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}