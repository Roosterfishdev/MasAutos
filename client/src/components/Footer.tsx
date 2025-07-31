import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";
import masautosLogoWhite from "../assets/masautos-logo-white.png";

export default function Footer() {
  const footerSections = [
    {
      title: "Browse",
      links: [
        "Search Cars",
        "Advanced Search", 
        "Popular Makes",
        "Featured Dealers"
      ]
    },
    {
      title: "Sell",
      links: [
        "Sell Your Car",
        "Instant Valuation",
        "Selling Tips", 
        "Dealer Portal"
      ]
    },
    {
      title: "Support",
      links: [
        "Help Center",
        "Contact Us",
        "Financing",
        "Warranty"
      ]
    }
  ];

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-6">
              <img 
                src={masautosLogoWhite} 
                alt="MasAutos" 
                className="h-8 w-auto"
              />
            </div>
            <p className="text-gray-400 mb-4">
              Find your perfect car with confidence. We connect buyers and sellers with quality vehicles and transparent pricing.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-orange-primary transition-colors">
                <FaFacebook className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-primary transition-colors">
                <FaTwitter className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-primary transition-colors">
                <FaInstagram className="h-6 w-6" />
              </a>
            </div>
          </div>
          
          {footerSections.map((section, index) => (
            <div key={index}>
              <h4 className="text-lg font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">© 2024 MasAutos. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
