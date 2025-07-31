import { Link } from "wouter";
import { Menu, User } from "lucide-react";
import masautosLogo from "../assets/masautos-logo.png";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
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
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Link href="/">
                <img 
                  src={masautosLogo} 
                  alt="MasAutos" 
                  className="h-10 w-auto cursor-pointer"
                />
              </Link>
            </div>
          </div>
          
          <nav className="hidden md:block">
            <div className="flex items-center space-x-8">
              <LanguageSwitcher />
              <a href="#" className="text-gray-700 hover:text-blue-primary transition-colors">{t('nav.buy')}</a>
              <a href="#" className="text-gray-700 hover:text-blue-primary transition-colors">{t('nav.sell')}</a>
              <a href="#" className="text-gray-700 hover:text-blue-primary transition-colors">{t('nav.finance')}</a>
              <a href="#" className="text-gray-700 hover:text-blue-primary transition-colors">{t('nav.about')}</a>
              
              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="flex items-center space-x-2">
                      <User className="h-4 w-4" />
                      <span>{user.email}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard">
                        <span className="cursor-pointer">{t('nav.dashboard')}</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem>{t('nav.profile')}</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout}>
                      {t('nav.logout')}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <div className="flex items-center space-x-4">
                  <Link href="/login">
                    <Button variant="ghost">
                      {t('nav.login')}
                    </Button>
                  </Link>
                  <Link href="/signup">
                    <Button className="bg-orange-primary text-white px-6 py-2 rounded-lg font-medium hover:bg-orange-600 transition-colors">
                      {t('nav.signup')}
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </nav>
          
          <div className="md:hidden">
            <Button variant="ghost" size="sm">
              <Menu className="text-gray-500 h-6 w-6" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
