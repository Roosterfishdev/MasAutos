import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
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
import { Car, User, Building } from "lucide-react";
import { provincias, getCantonesByProvincia } from "@/lib/costa-rica-locations";
import { useTranslation } from "react-i18next";


export default function Signup() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const { t } = useTranslation();
  const [userRole, setUserRole] = useState<"individual" | "agency">("individual");
  const [selectedProvincia, setSelectedProvincia] = useState<string>("");

  const form = useForm<AgencySignupData>({
    resolver: zodResolver(userRole === "agency" ? agencySignupSchema : signupSchema),
    defaultValues: {
      email: "",
      password: "",
      role: "individual",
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

  const signupMutation = useMutation({
    mutationFn: async (data: SignupData | AgencySignupData) => {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Signup failed");
      }
      
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Account created!",
        description: userRole === "agency" 
          ? "Your agency account has been created with a 30-day free trial."
          : "Your account has been created successfully.",
      });
      
      // Store user data in localStorage
      localStorage.setItem("user", JSON.stringify(data));
      
      // Navigate to dashboard
      navigate("/dashboard");
    },
    onError: (error: any) => {
      toast({
        title: "Signup failed",
        description: error.message || "Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: AgencySignupData) => {
    signupMutation.mutate({ ...data, role: userRole });
  };

  const handleRoleChange = (value: string) => {
    const role = value as "individual" | "agency";
    setUserRole(role);
    form.setValue("role", role);
  };

  const handleProvinciaChange = (provincia: string) => {
    setSelectedProvincia(provincia);
    form.setValue("provincia", provincia);
    // Reset canton when provincia changes
    form.setValue("canton", "");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full space-y-8">
        <div className="text-center">
          <Link href="/">
            <div className="flex items-center justify-center mb-6">
              <Car className="text-orange-primary h-12 w-12 mr-3" />
              <h1 className="text-3xl font-bold text-gray-900">CarMarket</h1>
            </div>
          </Link>
          <h2 className="text-2xl font-bold text-gray-900">Create your account</h2>
          <p className="mt-2 text-sm text-gray-600">
            Already have an account?{" "}
            <Link href="/login">
              <span className="font-medium text-blue-primary hover:text-blue-700 cursor-pointer">
                Sign in here
              </span>
            </Link>
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Join CarMarket</CardTitle>
            <CardDescription>
              Choose your account type and create your profile
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-6">
              <Label className="text-base font-medium">Are you an independent seller or an agency?</Label>
              <RadioGroup
                value={userRole}
                onValueChange={handleRoleChange}
                className="mt-3"
              >
                <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                  <RadioGroupItem value="individual" id="individual" />
                  <User className="h-5 w-5 text-gray-600" />
                  <div>
                    <Label htmlFor="individual" className="font-medium cursor-pointer">
                      Independent Seller
                    </Label>
                    <p className="text-sm text-gray-600">Sell your personal vehicle</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                  <RadioGroupItem value="agency" id="agency" />
                  <Building className="h-5 w-5 text-gray-600" />
                  <div>
                    <Label htmlFor="agency" className="font-medium cursor-pointer">
                      Agency/Dealer
                    </Label>
                    <p className="text-sm text-gray-600">
                      Manage inventory for your dealership 
                      <span className="text-blue-primary font-medium"> (30-day free trial, then $10/month)</span>
                    </p>
                  </div>
                </div>
              </RadioGroup>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>First Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John" {...field} />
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
                        <FormLabel>Last Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="john@example.com"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <Input
                          type="password"
                          placeholder="At least 6 characters"
                          {...field}
                        />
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
                      <FormLabel>Phone (Optional)</FormLabel>
                      <FormControl>
                        <Input
                          type="tel"
                          placeholder="(555) 123-4567"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {userRole === "agency" && (
                  <>
                    <div className="border-t pt-4 mt-6">
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Agency Information</h3>
                      
                      <FormField
                        control={form.control}
                        name="agencyName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Agency Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Premium Motors" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="contactEmail"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Contact Email</FormLabel>
                            <FormControl>
                              <Input
                                type="email"
                                placeholder="contact@agency.com"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                        <FormField
                          control={form.control}
                          name="contactPhone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone Number</FormLabel>
                              <FormControl>
                                <Input
                                  type="tel"
                                  placeholder="2234-5678"
                                  {...field}
                                />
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
                              <FormLabel>WhatsApp</FormLabel>
                              <FormControl>
                                <Input
                                  type="tel"
                                  placeholder="8888-9999"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="address"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Address</FormLabel>
                            <FormControl>
                              <Input placeholder="200m norte del BCR, Escazú" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="website"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Website (Optional)</FormLabel>
                            <FormControl>
                              <Input
                                type="url"
                                placeholder="https://agency.co.cr"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                        <FormField
                          control={form.control}
                          name="provincia"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Provincia</FormLabel>
                              <Select 
                                onValueChange={(value) => {
                                  field.onChange(value);
                                  handleProvinciaChange(value);
                                }}
                                value={field.value}
                              >
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select provincia" />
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
                              <Select 
                                onValueChange={field.onChange}
                                value={field.value}
                                disabled={!selectedProvincia}
                              >
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select cantón" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {selectedProvincia && getCantonesByProvincia(selectedProvincia).map((canton) => (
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
                            <FormLabel>Description (Optional)</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Tell customers about your agency..."
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </>
                )}

                <Button
                  type="submit"
                  className="w-full bg-orange-primary text-white hover:bg-orange-600"
                  disabled={signupMutation.isPending}
                >
                  {signupMutation.isPending 
                    ? "Creating account..." 
                    : userRole === "agency" 
                      ? "Create Agency Account" 
                      : "Create Account"
                  }
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}