import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import CardSections from '../components/CardSections';
import ProductGrid from '../components/ProductGrid';
import Newsletter from '../components/Newsletter';
import Footer from '../components/Footer';

export default function Index() {
  return (
    <div className="min-h-screen bg-transparent">
      <Navigation />
      
      <main className="max-w-[2560px] mx-auto p-4 pt-32 space-y-4">
        <Hero />
        <CardSections />
        <ProductGrid />

        {/* How It Works Section */}
        <section className="bg-gradient-to-br from-koffee-dark-blue to-koffee-blue rounded-3xl p-6 md:p-8">
          <div className="text-center mb-6 md:mb-8">
            <h2 className="text-white font-archivo text-[24px] md:text-[42px] font-bold leading-[28px] md:leading-[48px] tracking-[-0.8px] md:tracking-[-1.5px] mb-3 md:mb-4">
              JAK OTRZYMAĆ DARMOWĄ KAWĘ
            </h2>
            <p className="text-white/90 font-inter text-[12px] md:text-[16px] font-medium leading-4 md:leading-6 max-w-[600px] mx-auto">
              Otrzymanie darmowej próbki kawy jest proste i zajmuje tylko kilka minut. Bez sztuczek, bez ukrytych opłat, bez subskrypcji.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {/* Step 1 */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 md:p-6 text-center">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-koffee-green rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                <span className="text-koffee-dark-blue font-archivo text-[18px] md:text-[24px] font-bold">1</span>
              </div>
              <h3 className="text-white font-archivo text-[14px] md:text-[18px] font-bold leading-[16px] md:leading-[22px] mb-2 md:mb-3">
                PRZEGLĄDAJ I WYBIERZ
              </h3>
              <p className="text-white/80 font-inter text-[10px] md:text-[14px] font-medium leading-3 md:leading-5">
                Przeglądaj naszą ofertę kaw i wybierz ulubione palenie. Kliknij produkt, aby poznać jego unikalny profil smakowy.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 md:p-6 text-center">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-koffee-green rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                <span className="text-koffee-dark-blue font-archivo text-[18px] md:text-[24px] font-bold">2</span>
              </div>
              <h3 className="text-white font-archivo text-[14px] md:text-[18px] font-bold leading-[16px] md:leading-[22px] mb-2 md:mb-3">
                DODAJ DO KOSZYKA
              </h3>
              <p className="text-white/80 font-inter text-[10px] md:text-[14px] font-medium leading-3 md:leading-5">
                Kliknij „Zamów darmową próbkę” i dodaj wybraną kawę do koszyka. Zobaczysz, że jest ZA DARMO — bez ukrytych kosztów.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 md:p-6 text-center">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-koffee-green rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                <span className="text-koffee-dark-blue font-archivo text-[18px] md:text-[24px] font-bold">3</span>
              </div>
              <h3 className="text-white font-archivo text-[14px] md:text-[18px] font-bold leading-[16px] md:leading-[22px] mb-2 md:mb-3">
                SFINALIZUJ ZAMÓWIENIE
              </h3>
              <p className="text-white/80 font-inter text-[10px] md:text-[14px] font-medium leading-3 md:leading-5">
                Wpisz dane do wysyłki i potwierdź. Wyślemy darmową próbkę prosto pod Twoje drzwi w ciągu 7–14 dni.
              </p>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-6 md:mt-8 bg-white/5 rounded-2xl p-4 md:p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div>
                <h4 className="text-koffee-green font-archivo text-[14px] md:text-[18px] font-bold mb-2 md:mb-3">
                  Co otrzymasz:
                </h4>
                <ul className="space-y-1 md:space-y-2">
                  <li className="text-white/90 font-inter text-[10px] md:text-[14px] font-medium flex items-center">
                    <span className="text-koffee-green mr-2">•</span>
                    Próbka: 250 g (wystarcza na 3–4 filiżanki)
                  </li>
                  <li className="text-white/90 font-inter text-[10px] md:text-[14px] font-medium flex items-center">
                    <span className="text-koffee-green mr-2">•</span>
                    Instrukcje i wskazówki parzenia
                  </li>
                  <li className="text-white/90 font-inter text-[10px] md:text-[14px] font-medium flex items-center">
                    <span className="text-koffee-green mr-2">•</span>
                    Informacje o pochodzeniu i stopniu palenia
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-koffee-green font-archivo text-[14px] md:text-[18px] font-bold mb-2 md:mb-3">
                  Co obiecujemy:
                </h4>
                <ul className="space-y-1 md:space-y-2">
                  <li className="text-white/90 font-inter text-[10px] md:text-[14px] font-medium flex items-center">
                    <span className="text-koffee-green mr-2">•</span>
                    100% za darmo — bez płatności
                  </li>
                  <li className="text-white/90 font-inter text-[10px] md:text-[14px] font-medium flex items-center">
                    <span className="text-koffee-green mr-2">•</span>
                    Bez automatycznych subskrypcji i zobowiązań
                  </li>
                  <li className="text-white/90 font-inter text-[10px] md:text-[14px] font-medium flex items-center">
                    <span className="text-koffee-green mr-2">•</span>
                    Twoje dane pozostają prywatne i bezpieczne
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center mt-6 md:mt-8">
            <a
              href="/shop"
              className="inline-block bg-koffee-green text-koffee-dark-blue font-archivo font-bold text-[14px] md:text-[18px] px-6 md:px-8 py-3 md:py-4 rounded-full hover:bg-koffee-green/90 transition-colors shadow-lg"
            >
              Przeglądaj kawy i zamów darmową próbkę
            </a>
          </div>
        </section>

        {/* FAQ Preview Section */}
        <section className="bg-grad-green rounded-3xl p-6 md:p-8">
          <div className="text-center mb-6 md:mb-8">
            <h2 className="text-koffee-dark-blue font-archivo text-[24px] md:text-[42px] font-bold leading-[28px] md:leading-[48px] tracking-[-0.8px] md:tracking-[-1.5px] mb-3 md:mb-4">
              MASZ PYTANIA?
            </h2>
            <p className="text-koffee-dark-blue font-inter text-[12px] md:text-[16px] font-medium leading-4 md:leading-6 max-w-[600px] mx-auto mb-4 md:mb-6">
              Poznaj odpowiedzi na pytania o darmowe próbki, wysyłkę i więcej.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
            <div className="bg-white/20 rounded-2xl p-4 md:p-6 text-center">
              <div className="text-koffee-dark-blue font-archivo text-[16px] md:text-[20px] font-bold mb-2">
                Czy to naprawdę za darmo?
              </div>
              <div className="text-koffee-dark-blue/80 font-inter text-[10px] md:text-[12px] font-medium">
                W 100% za darmo — bez ukrytych kosztów
              </div>
            </div>
            <div className="bg-white/20 rounded-2xl p-4 md:p-6 text-center">
              <div className="text-koffee-dark-blue font-archivo text-[16px] md:text-[20px] font-bold mb-2">
                Wysyłka na cały świat?
              </div>
              <div className="text-koffee-dark-blue/80 font-inter text-[10px] md:text-[12px] font-medium">
                Darmowa dostawa w dowolne miejsce w 7–14 dni
              </div>
            </div>
            <div className="bg-white/20 rounded-2xl p-4 md:p-6 text-center">
              <div className="text-koffee-dark-blue font-archivo text-[16px] md:text-[20px] font-bold mb-2">
                Jakieś zobowiązania?
              </div>
              <div className="text-koffee-dark-blue/80 font-inter text-[10px] md:text-[12px] font-medium">
                Bez subskrypcji ani przyszłych opłat
              </div>
            </div>
          </div>

          {/* FAQ CTA Button */}
          <div className="text-center">
            <a
              href="/faq"
              className="inline-block bg-koffee-dark-blue text-koffee-green font-archivo font-bold text-[14px] md:text-[18px] px-6 md:px-8 py-3 md:py-4 rounded-full hover:bg-koffee-dark-blue/90 transition-colors shadow-lg mr-4"
            >
              Zobacz wszystkie FAQ
            </a>
            <a
              href="/shop"
              className="inline-block bg-white text-koffee-dark-blue font-archivo font-bold text-[14px] md:text-[18px] px-6 md:px-8 py-3 md:py-4 rounded-full hover:bg-white/90 transition-colors shadow-lg"
            >
              Rozpocznij swoją darmową kawową przygodę
            </a>
          </div>
        </section>

        <Newsletter />
        <Footer />
      </main>
    </div>
  );
}
