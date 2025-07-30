import { Car, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                <Car className="text-orange-primary mr-2 h-8 w-8" />
                CarMarket
              </h1>
            </div>
          </div>
          
          <nav className="hidden md:block">
            <div className="flex items-center space-x-8">
              <a href="#" className="text-gray-700 hover:text-blue-primary transition-colors">Buy</a>
              <a href="#" className="text-gray-700 hover:text-blue-primary transition-colors">Sell</a>
              <a href="#" className="text-gray-700 hover:text-blue-primary transition-colors">Finance</a>
              <a href="#" className="text-gray-700 hover:text-blue-primary transition-colors">About</a>
              <Button className="bg-orange-primary text-white px-6 py-2 rounded-lg font-medium hover:bg-orange-600 transition-colors">
                Sign In
              </Button>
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
