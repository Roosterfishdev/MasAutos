import { Car, Users, Shield, Clock } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Stats() {
  const { t } = useTranslation();
  const stats = [
    {
      icon: Car,
      value: "50,000+",
      label: "Cars Available",
      bgColor: "bg-orange-primary"
    },
    {
      icon: Users,
      value: "100,000+",
      label: "Happy Customers", 
      bgColor: "bg-blue-primary"
    },
    {
      icon: Shield,
      value: "100%",
      label: "Verified Listings",
      bgColor: "bg-orange-primary"
    },
    {
      icon: Clock,
      value: "24/7",
      label: "Customer Support",
      bgColor: "bg-blue-primary"
    }
  ];

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">{t('stats.whyChoose')}</h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {t('stats.description')}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="text-center">
                <div className={`${stat.bgColor} text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <IconComponent className="h-8 w-8" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
