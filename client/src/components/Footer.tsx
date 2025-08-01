import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import masautosLogoWhite from "../assets/masautos-logo-white.png";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export default function Footer() {
  const { t } = useTranslation();
  
  const footerSections = [
    {
      title: t('footer.browse'),
      links: [
        t('footer.searchCars'),
        t('footer.advancedSearch'), 
        t('footer.popularMakes'),
        t('footer.featuredDealers')
      ]
    },
    {
      title: t('footer.sell'),
      links: [
        t('footer.sellYourCar'),
        t('footer.instantValuation'),
        t('footer.sellingTips'), 
        t('footer.dealerPortal')
      ]
    },
    {
      title: t('footer.support'),
      links: [
        t('footer.helpCenter'),
        t('footer.contactUs'),
        t('footer.financing'),
        t('footer.warranty')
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
              {t('footer.description')}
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
          <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
            <p className="text-gray-400 text-sm">{t('footer.copyright')}</p>
            <LanguageSwitcher />
          </div>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">{t('footer.privacyPolicy')}</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">{t('footer.termsOfService')}</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">{t('footer.cookiePolicy')}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
