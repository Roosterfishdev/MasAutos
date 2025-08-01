import { Link } from "wouter";
import { Menu, User } from "lucide-react";
import masautosLogo from "../assets/masautos-logo.png";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { useTranslation } from "react-i18next";

export default function Header() {
  const { user, signOut } = useAuth();
  const { t } = useTranslation();

  const handleLogout = async () => {
    try {
      await signOut();
      window.location.href = "/";
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left Side: Logo and Main Menu */}
          <div className="flex items-center space-x-8">
            <div className="flex-shrink-0">
              <Link href="/">
                <img 
                  src={masautosLogo} 
                  alt="MasAutos" 
                  className="h-10 w-auto cursor-pointer"
                />
              </Link>
            </div>
            
            {/* Main Navigation - Desktop */}
            <nav className="hidden md:block">
              <div className="flex items-center space-x-6">
                <Link href="/buy" className="text-gray-700 hover:text-blue-primary transition-colors font-medium">
                  {t('nav.buy')}
                </Link>
                <Link href="/blog" className="text-gray-700 hover:text-blue-primary transition-colors font-medium">
                  Blog
                </Link>
              </div>
            </nav>
          </div>
          
          {/* Right Side: Authentication Actions */}
          <div className="flex items-center space-x-4">
            {user ? (
              /* Logged-in users: Profile icon */
              <Link href="/dashboard">
                <Button variant="ghost" size="sm" className="flex items-center space-x-2">
                  <User className="h-5 w-5" />
                </Button>
              </Link>
            ) : (
              /* Non-logged-in users: Login link + Sell button */
              <div className="hidden md:flex items-center space-x-4">
                <Link href="/login" className="text-gray-700 hover:text-blue-primary transition-colors font-medium">
                  Iniciar sesión
                </Link>
                <Link href="/sell">
                  <Button className="bg-orange-primary text-white px-6 py-2 rounded-lg font-medium hover:bg-orange-600 transition-colors">
                    Vender tu auto
                  </Button>
                </Link>
              </div>
            )}
            
            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <Button variant="ghost" size="sm">
                <Menu className="text-gray-500 h-6 w-6" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
