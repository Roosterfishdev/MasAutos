import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTranslation } from "react-i18next";

export default function Hero() {
  const { t } = useTranslation();
  
  return (
    <section className="bg-gradient-to-br from-gray-50 to-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('home.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t('home.subtitle')}
          </p>
        </div>
        
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t('car.make')}</label>
              <Select>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder={t('search.anyMake')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">{t('search.anyMake')}</SelectItem>
                  <SelectItem value="toyota">Toyota</SelectItem>
                  <SelectItem value="honda">Honda</SelectItem>
                  <SelectItem value="ford">Ford</SelectItem>
                  <SelectItem value="bmw">BMW</SelectItem>
                  <SelectItem value="audi">Audi</SelectItem>
                  <SelectItem value="tesla">Tesla</SelectItem>
                  <SelectItem value="subaru">Subaru</SelectItem>
                  <SelectItem value="chevrolet">Chevrolet</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t('car.model')}</label>
              <Select>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder={t('search.anyModel')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">{t('search.anyModel')}</SelectItem>
                  <SelectItem value="camry">Camry</SelectItem>
                  <SelectItem value="civic">Civic</SelectItem>
                  <SelectItem value="f-150">F-150</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t('search.maxPrice')}</label>
              <Select>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder={t('search.anyPrice')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">{t('search.anyPrice')}</SelectItem>
                  <SelectItem value="15000">$15,000</SelectItem>
                  <SelectItem value="25000">$25,000</SelectItem>
                  <SelectItem value="35000">$35,000</SelectItem>
                  <SelectItem value="50000">$50,000+</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t('car.year')}</label>
              <Select>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder={t('search.anyYear')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">{t('search.anyYear')}</SelectItem>
                  <SelectItem value="2023">2023</SelectItem>
                  <SelectItem value="2022">2022</SelectItem>
                  <SelectItem value="2021">2021</SelectItem>
                  <SelectItem value="2020">2020</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <Button className="w-full bg-orange-primary text-white py-4 rounded-lg font-semibold text-lg hover:bg-orange-600 transition-colors">
            <Search className="mr-2 h-5 w-5" />
            Search Cars
          </Button>
        </div>
      </div>
    </section>
  );
}
