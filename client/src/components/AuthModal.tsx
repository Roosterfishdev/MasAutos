import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/contexts/AuthContext";
import { useTranslation } from "react-i18next";
import { useToast } from "@/hooks/use-toast";
import { Eye, EyeOff, Heart } from "lucide-react";
import { FaGoogle } from "react-icons/fa";
import { supabase } from "@/lib/supabase";


interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  returnUrl?: string;
}

export default function AuthModal({ isOpen, onClose, onSuccess, returnUrl }: AuthModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { signIn, signUp } = useAuth();
  const { t } = useTranslation();
  const { toast } = useToast();

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await signIn(email, password);
      toast({
        title: t('auth.signInSuccess'),
        variant: "default"
      });
      onClose();
      // Store return URL in sessionStorage for after onboarding (if needed)
      if (returnUrl) {
        sessionStorage.setItem('showWelcomeAfterOnboarding', 'true');
        sessionStorage.setItem('returnUrlAfterOnboarding', returnUrl);
      }
      onSuccess?.();
    } catch (error: any) {
      toast({
        title: error.message || t('auth.signInError'),
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    console.log('Starting signup process...', email);

    try {
      // Use standard signup flow without pre-assigned role
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) throw error;

      console.log('Signup result:', data);

      // Check if email confirmation is required
      if (data.user && !data.session) {
        toast({
          title: 'Revisa tu correo',
          description: 'Te hemos enviado un enlace de confirmación',
          variant: "default"
        });
        onClose();
        return;
      }

      toast({
        title: t('auth.signUpSuccess'),
        variant: "default"
      });
      onClose();
      // Store return URL in sessionStorage for after onboarding
      if (returnUrl) {
        sessionStorage.setItem('showWelcomeAfterOnboarding', 'true');
        sessionStorage.setItem('returnUrlAfterOnboarding', returnUrl);
      }
      // TEMPORARILY DISABLED FOR DEBUGGING
      console.log('🛑 AUTHMODAL REDIRECT DISABLED FOR DEBUGGING');
      
      /* setTimeout(() => {
        window.location.href = '/onboarding';
      }, 500); */
    } catch (error: any) {
      toast({
        title: error.message || t('auth.signUpError'),
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`
        }
      });
      
      if (error) throw error;
      
      onClose();
      // Google sign-in redirects, so welcome page will be handled after redirect
    } catch (error: any) {
      toast({
        title: error.message || t('auth.googleError'),
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setEmail("");
    setPassword("");
    setShowPassword(false);
    setIsLoading(false);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={(open) => {
        console.log('Dialog open change:', open);
        if (!open) handleClose();
      }}>
      <DialogContent 
        className="sm:max-w-md" 
        data-auth-modal
        onClick={(e) => {
          console.log('🔒 MODAL CONTENT CLICKED - stopping propagation');
          e.stopPropagation();
        }}
        onFocus={(e) => {
          console.log('🔒 MODAL CONTENT FOCUSED');
          e.stopPropagation();
        }}
      >
        <DialogHeader className="text-center">
          <div className="mx-auto w-12 h-12 bg-red-50 rounded-full flex items-center justify-center mb-4">
            <Heart className="w-6 h-6 text-red-500" />
          </div>
          <DialogTitle className="text-xl font-semibold">
            {t('auth.saveYourFavorites')}
          </DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="signin" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger 
              value="signin"
              onClick={(e) => {
                console.log('Sign In tab clicked');
                e.stopPropagation();
              }}
            >
              {t('auth.signIn')}
            </TabsTrigger>
            <TabsTrigger 
              value="signup"
              onClick={(e) => {
                console.log('Sign Up tab clicked');
                e.stopPropagation();
              }}
            >
              {t('auth.signUp')}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="signin" className="space-y-4">
            <p className="text-sm text-gray-600 text-center">
              {t('auth.signInToSaveFavorites')}
            </p>
            
            <form onSubmit={handleSignIn} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="signin-email">{t('auth.email')}</Label>
                <Input
                  id="signin-email"
                  type="email"
                  placeholder={t('auth.emailPlaceholder')}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="signin-password">{t('auth.password')}</Label>
                <div className="relative">
                  <Input
                    id="signin-password"
                    type={showPassword ? "text" : "password"}
                    placeholder={t('auth.passwordPlaceholder')}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 transform -translate-y-1/2"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-gray-400" />
                    ) : (
                      <Eye className="h-4 w-4 text-gray-400" />
                    )}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-[#FF6107] hover:bg-[#e55506]"
                disabled={isLoading}
              >
                {isLoading ? t('auth.signingIn') : t('auth.signIn')}
              </Button>
            </form>
            
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                  {t('auth.orContinueWith')}
                </span>
              </div>
            </div>

            <Button
              type="button"
              variant="outline"
              onClick={handleGoogleSignIn}
              disabled={isLoading}
              className="w-full"
            >
              <FaGoogle className="mr-2 h-4 w-4" />
              {t('auth.continueWithGoogle')}
            </Button>
          </TabsContent>

          <TabsContent value="signup" className="space-y-4">
            <p className="text-sm text-gray-600 text-center">
              {t('auth.signUpToSaveFavorites')}
            </p>
            
            <form onSubmit={handleSignUp} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="signup-email">{t('auth.email')}</Label>
                <Input
                  id="signup-email"
                  type="email"
                  placeholder={t('auth.emailPlaceholder')}
                  value={email}
                  onChange={(e) => {
                    console.log('Email input change:', e.target.value);
                    setEmail(e.target.value);
                  }}
                  onFocus={(e) => {
                    console.log('Email input focused');
                    e.stopPropagation();
                  }}
                  onKeyDown={(e) => {
                    console.log('Email input key:', e.key);
                    e.stopPropagation();
                  }}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="signup-password">{t('auth.password')}</Label>
                <div className="relative">
                  <Input
                    id="signup-password"
                    type={showPassword ? "text" : "password"}
                    placeholder={t('auth.passwordPlaceholder')}
                    value={password}
                    onChange={(e) => {
                      console.log('Password input change:', e.target.value.length);
                      setPassword(e.target.value);
                    }}
                    onFocus={(e) => {
                      console.log('Password input focused');
                      e.stopPropagation();
                    }}
                    onKeyDown={(e) => {
                      console.log('Password input key:', e.key);
                      e.stopPropagation();
                    }}
                    required
                    minLength={6}
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 transform -translate-y-1/2"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-gray-400" />
                    ) : (
                      <Eye className="h-4 w-4 text-gray-400" />
                    )}
                  </button>
                </div>
                <p className="text-xs text-gray-500">{t('auth.passwordRequirement')}</p>
              </div>



              <Button
                type="submit"
                className="w-full bg-[#FF6107] hover:bg-[#e55506]"
                disabled={isLoading}
                onClick={(e) => {
                  console.log('Registrarse button clicked!', email, password);
                  console.log('Button type:', e.currentTarget.type);
                  console.log('Form element:', e.currentTarget.form);
                  // Let the form submission handle it naturally
                }}
              >
                {isLoading ? t('auth.creatingAccount') : t('auth.createAccount')}
              </Button>
            </form>
            
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                  {t('auth.orContinueWith')}
                </span>
              </div>
            </div>

            <Button
              type="button"
              variant="outline"
              onClick={handleGoogleSignIn}
              disabled={isLoading}
              className="w-full"
            >
              <FaGoogle className="mr-2 h-4 w-4" />
              {t('auth.continueWithGoogle')}
            </Button>
          </TabsContent>
        </Tabs>
      </DialogContent>
      </Dialog>
    </>
  );
}