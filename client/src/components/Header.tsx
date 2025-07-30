import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Car, Menu, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useTranslation } from "react-i18next";

interface UserData {
  user: {
    id: string;
    email: string;
    role: string;
    firstName: string;
    lastName: string;
  };
}

export default function Header() {
  const [userData, setUserData] = useState<UserData | null>(null);
  const { t } = useTranslation();

  useEffect(() => {
    const checkUser = () => {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        try {
          setUserData(JSON.parse(storedUser));
        } catch (error) {
          localStorage.removeItem("user");
        }
      }
    };

    checkUser();
    // Listen for storage changes (logout from other tabs)
    window.addEventListener("storage", checkUser);
    return () => window.removeEventListener("storage", checkUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUserData(null);
    window.location.href = "/";
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Link href="/">
                <h1 className="text-2xl font-bold text-gray-900 flex items-center cursor-pointer">
                  <Car className="text-orange-primary mr-2 h-8 w-8" />
                  CarMarket
                </h1>
              </Link>
            </div>
          </div>
          
          <nav className="hidden md:block">
            <div className="flex items-center space-x-8">
              <LanguageSwitcher />
              <a href="#" className="text-gray-700 hover:text-blue-primary transition-colors">Buy</a>
              <a href="#" className="text-gray-700 hover:text-blue-primary transition-colors">Sell</a>
              <a href="#" className="text-gray-700 hover:text-blue-primary transition-colors">Finance</a>
              <a href="#" className="text-gray-700 hover:text-blue-primary transition-colors">About</a>
              
              {userData ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="flex items-center space-x-2">
                      <User className="h-4 w-4" />
                      <span>{userData.user.firstName}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard">
                        <span className="cursor-pointer">{t('nav.dashboard')}</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem>Profile</DropdownMenuItem>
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
