import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useLocation } from "wouter";
import { signupSchema, agencySignupSchema, type SignupData, type AgencySignupData } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { Car, User, Building } from "lucide-react";
import { provincias, getCantonesByProvincia } from "@/lib/costa-rica-locations";
import { useTranslation } from "react-i18next";

export default function Signup() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const { t } = useTranslation();
  const { signUp } = useAuth();
  const [userRole, setUserRole] = useState<"individual" | "agency">("individual");
  const [selectedProvincia, setSelectedProvincia] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const form = useForm<AgencySignupData>({
    resolver: zodResolver(userRole === "agency" ? agencySignupSchema : signupSchema),
    mode: "onChange", // Enable real-time validation
    defaultValues: {
      email: "",
      password: "",
      role: userRole, // Use userRole state
      firstName: "",
      lastName: "",
      phone: "",
      agencyName: "",
      address: "",
      provincia: "",
      canton: "",
      contactEmail: "",
      contactPhone: "",
      whatsapp: "",
      website: "",
      description: "",
    },
  });

  const onSubmit = async (data: SignupData | AgencySignupData) => {
    console.log('Form submitted with data:', { userRole, data });
    setLoading(true);
    try {
      const userData = {
        role: userRole, // Use the userRole state instead of data.role
        firstName: data.firstName,
        lastName: data.lastName,
        phone: data.phone,
      };

      const agencyData = userRole === "agency" ? {
        name: (data as AgencySignupData).agencyName,
        address: (data as AgencySignupData).address,
        provincia: (data as AgencySignupData).provincia,
        canton: (data as AgencySignupData).canton,
        contactEmail: (data as AgencySignupData).contactEmail,
        contactPhone: (data as AgencySignupData).contactPhone,
        whatsapp: (data as AgencySignupData).whatsapp,
        website: (data as AgencySignupData).website,
        description: (data as AgencySignupData).description,
      } : null;

      console.log('Calling signUp with:', { email: data.email, userData, agencyData });
      await signUp(data.email, data.password, { ...userData, agencyData });
      
      toast({
        title: "Account created!",
        description: userRole === "agency" 
          ? "Your agency account has been created with a 30-day free trial."
          : "Your account has been created successfully.",
      });
      
      // Wait a moment for Supabase auth state to update, then navigate
      setTimeout(() => {
        navigate("/dashboard");
      }, 100);
    } catch (error: any) {
      toast({
        title: "Signup failed",
        description: error.message || "Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const availableCantones = selectedProvincia ? getCantonesByProvincia(selectedProvincia) : [];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <Link href="/">
            <div className="flex items-center justify-center mb-6">
              <Car className="text-orange-primary h-12 w-12 mr-3" />
              <h1 className="text-3xl font-bold text-gray-900">CarMarket</h1>
            </div>
          </Link>
          <h2 className="text-2xl font-bold text-gray-900">{t('auth.signup')}</h2>
          <p className="mt-2 text-sm text-gray-600">
            {t('auth.alreadyHaveAccount')}{" "}
            <Link href="/login">
              <span className="font-medium text-blue-primary hover:text-blue-700 cursor-pointer">
                {t('auth.login')}
              </span>
            </Link>
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Create Your Account</CardTitle>
            <CardDescription>
              Choose your account type and fill in your information
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* Account Type Selection */}
                <div className="space-y-4">
                  <Label className="text-base font-medium">Account Type</Label>
                  <RadioGroup
                    value={userRole}
                    onValueChange={(value: "individual" | "agency") => {
                      setUserRole(value);
                      form.setValue("role", value);
                      // Clear form errors when switching roles
                      form.clearErrors();
                      // Reset resolver for new role type
                      const newResolver = zodResolver(value === "agency" ? agencySignupSchema : signupSchema);
                      // Don't reset form values, just update validation
                    }}
                    className="grid grid-cols-2 gap-4"
                  >
                    <div className="flex items-center space-x-2 border rounded-lg p-4">
                      <RadioGroupItem value="individual" id="individual" />
                      <Label htmlFor="individual" className="flex items-center cursor-pointer">
                        <User className="w-4 h-4 mr-2" />
                        Individual Seller
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 border rounded-lg p-4">
                      <RadioGroupItem value="agency" id="agency" />
                      <Label htmlFor="agency" className="flex items-center cursor-pointer">
                        <Building className="w-4 h-4 mr-2" />
                        Car Agency/Dealer
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Basic Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t('auth.firstName')} *</FormLabel>
                        <FormControl>
                          <Input placeholder={t('auth.firstName')} {...field} />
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
                        <FormLabel>{t('auth.lastName')} *</FormLabel>
                        <FormControl>
                          <Input placeholder={t('auth.lastName')} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t('auth.email')} *</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder={t('auth.email')} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t('auth.phone')}</FormLabel>
                        <FormControl>
                          <Input placeholder="8888-8888" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('auth.password')} *</FormLabel>
                      <FormControl>
                        <Input type="password" placeholder={t('auth.password')} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Agency Fields */}
                {userRole === "agency" && (
                  <div className="space-y-4 border-t pt-6">
                    <h3 className="text-lg font-medium text-gray-900">Agency Information</h3>
                    
                    <FormField
                      control={form.control}
                      name="agencyName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Agency Name *</FormLabel>
                          <FormControl>
                            <Input placeholder="Your Agency Name" {...field} />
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
                            <FormLabel>Provincia</FormLabel>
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
                                  <SelectValue placeholder="Select Provincia" />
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
                            <FormLabel>Cantón</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select Cantón" />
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
                      name="whatsapp"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>WhatsApp</FormLabel>
                          <FormControl>
                            <Input placeholder="8888-8888" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full bg-orange-primary text-white hover:bg-orange-600"
                  disabled={loading}
                  onClick={() => {
                    console.log('Submit button clicked');
                    console.log('Form errors:', form.formState.errors);
                    console.log('Form values:', form.getValues());
                  }}
                >
                  {loading ? t('common.loading') : t('auth.createAccount')}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}