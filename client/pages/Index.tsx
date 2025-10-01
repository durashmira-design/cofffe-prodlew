import { Link } from "react-router-dom";
import { RawImg } from "@components";

export default function Index() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-blue-600 text-white px-4 py-2 rounded"
      >
        Przejdź do treści
      </a>

      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12 py-2 sm:py-3 lg:py-4">
          <nav className="flex flex-wrap items-center justify-center lg:justify-between">
            <div className="order-1 mb-4 lg:mb-0">
              <a href="/" className="block">
                <RawImg
                  image="https://www.amayatheme.redsun.design/roastery/wp-content/uploads/sites/2/2021/01/Amaya-logo.png"
                  alt="Amaya Roastery"
                  className="h-12 sm:h-16 lg:h-20 w-auto"
                />
              </a>
            </div>

            <div className="order-2 w-full lg:w-auto">
              <ul className="flex flex-wrap justify-center lg:justify-end items-center space-x-4 sm:space-x-6 lg:space-x-8 text-xs sm:text-sm font-semibold uppercase tracking-wide">
                <li>
                  <a href="/" className="text-gray-800 hover:text-amber-600 transition-colors py-2 px-1">
                    Strona główna
                  </a>
                </li>
                <li>
                  <a href="#content" className="text-gray-800 hover:text-amber-600 transition-colors py-2 px-1">
                    Sklep
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>
      </header>

      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <video
            src="https://cdn.builder.io/o/assets%2F86f4e443f35a4609b52c42bedac1a4c2%2Fa98b04738a8f47d5b29d75438481d8e8?alt=media&token=2d586d21-83e6-4b58-8a15-3dd9211d7199&apiKey=86f4e443f35a4609b52c42bedac1a4c2"
            className="w-full h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            preload="none"
            poster="/placeholder.svg"
            aria-label="Film w tle przedstawiający kawę"
          />
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-lg lg:max-w-2xl">
            <div className="bg-white/90 backdrop-blur-sm rounded-lg shadow-xl p-6 sm:p-8 lg:p-12 mx-4 sm:mx-6 lg:mx-0">
              <span className="inline-block text-xs sm:text-sm font-medium uppercase tracking-widest text-gray-600 mb-3 sm:mb-4">
                Darmowa degustacja kawy
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-serif font-medium text-gray-900 mb-4 sm:mb-6 leading-tight">
                Wypróbuj dowolną kawę <em className="italic">całkowicie za darmo</em>
              </h1>

              <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 leading-relaxed">
                Poznaj naszą linię kaw specialty bez żadnych kosztów. Wybierz dowolną kawę, dodaj do koszyka, złóż zamówienie i ciesz się darmową próbką dostarczoną prosto pod drzwi.
              </p>

              <a
                href="#content"
                className="inline-block bg-amber-600 hover:bg-amber-700 text-white font-medium uppercase tracking-wide text-sm px-6 sm:px-8 py-3 sm:py-4 border-2 border-amber-600 hover:border-amber-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
              >
                Przeglądaj kawy
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-12 bg-amber-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-medium mb-4">
              Rozpocznij darmową degustację kawy już dziś
            </h2>
            <p className="text-lg sm:text-xl mb-6 text-amber-100">
              Bez płatności • Bez abonamentu • Darmowa wysyłka • Możesz zrezygnować w każdej chwili
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6">
              <a
                href="#content"
                className="bg-white text-amber-600 hover:bg-gray-100 font-bold uppercase tracking-wide text-sm px-8 py-4 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-amber-600"
              >
                Wybierz darmową kawę
              </a>
              <span className="text-amber-100 text-sm">
                Wybierz dowolną kawę poniżej, aby rozpocząć degustację
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-amber-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-medium text-gray-900 mb-8">
            Jak działa nasza darmowa degustacja kawy
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                1
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Wybierz kawę</h3>
              <p className="text-gray-600">Zdecyduj się na dowolną kawę z naszej kolekcji premium</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                2
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Dokończ zamówienie</h3>
              <p className="text-gray-600">Dodaj do koszyka i przejdź do kasy – wysyłka jest w 100% darmowa</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                3
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Delektuj się kawą</h3>
              <p className="text-gray-600">Odbierz darmową próbkę i odkryj mieszankę idealną dla siebie</p>
            </div>
          </div>

          <div className="mt-12 p-6 bg-white rounded-lg shadow-md max-w-2xl mx-auto">
            <p className="text-lg font-medium text-gray-900 mb-2">Oferta limitowana</p>
            <p className="text-gray-600">
              Jedna darmowa próbka kawy na klienta. Bez subskrypcji, bez ukrytych kosztów. Tylko najwyższej jakości kawa, abyś mógł poznać nasz smak z pierwszej ręki.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20" id="content">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <span className="inline-block text-xs sm:text-sm font-medium uppercase tracking-widest text-amber-600 mb-3 sm:mb-4">
            Kolekcja degustacyjna
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-medium text-gray-900 mb-4 sm:mb-6">
            Wybierz swoją darmową kawę
          </h2>

          <div className="w-0.5 h-8 sm:h-10 bg-amber-600 mx-auto mb-6 sm:mb-8"></div>

          <p className="text-base sm:text-lg text-gray-600 mb-2 max-w-2xl mx-auto">
            Wybierz dowolną kawę, dodaj ją do koszyka i odbierz darmową próbkę. Zero zobowiązań – tylko najwyższej jakości kawa dostarczona za darmo.
          </p>
          <p className="text-sm text-gray-500 mb-8 sm:mb-12 max-w-2xl mx-auto">Limit: 1 produkt na zamówienie.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              {
                name: "Kolumbia – ciemne palenie",
                image:
                  "https://www.amayatheme.redsun.design/roastery/wp-content/uploads/sites/2/2020/08/coffee-bag-01-600x839.jpg",
                price: "$18.00 – $26.00",
                link: "/products/colombia-dark-roast",
              },
              {
                name: "Swiss Water – bezkofeinowa",
                image:
                  "https://www.amayatheme.redsun.design/roastery/wp-content/uploads/sites/2/2020/08/coffee-bag-02-600x839.jpg",
                price: "$19.00 – $27.00",
                link: "/products/swiss-water-decaf",
              },
              {
                name: "Palenie francuskie",
                image:
                  "https://www.amayatheme.redsun.design/roastery/wp-content/uploads/sites/2/2020/08/coffee-bag-03-600x839.jpg",
                price: "$17.00 – $25.00",
                link: "/products/french-roast",
              },
              {
                name: "Mieszanka śniadaniowa",
                image:
                  "https://www.amayatheme.redsun.design/roastery/wp-content/uploads/sites/2/2020/08/coffee-04-600x839.jpg",
                price: "$16.00 – $24.00",
                link: "/products/breakfast-blend",
              },
            ].map((product, index) => (
              <Link key={index} to={product.link} className="group cursor-pointer block">
                <div className="aspect-[3/4] mb-4 overflow-hidden rounded-lg">
                  <RawImg
                    image={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-lg sm:text-xl font-serif font-medium text-gray-900 mb-2 group-hover:text-amber-600 transition-colors">
                  {product.name}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-amber-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block text-xs sm:text-sm font-medium uppercase tracking-widest text-amber-600 mb-3 sm:mb-4">
                Pochodzenie kawy
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-medium text-gray-900 mb-6">
                Od ziarna do filiżanki
              </h2>
              <div className="w-0.5 h-8 sm:h-10 bg-amber-600 mx-auto mb-8"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-serif font-medium text-gray-900 mb-6">Uprawy w wysokich górach</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Nasza podróż zaczyna się w mglistych górach Kolumbii, gdzie pokolenia rolników dopracowały sztukę uprawy wyjątkowych ziaren. Na wysokości 1200–2000 m n.p.m. chłodne powietrze i żyzne wulkaniczne gleby tworzą idealne warunki do rozwoju złożonych smaków i żywej kwasowości.
                </p>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Każda farma, z którą współpracujemy, ma własną historię. Poranne mgły osłaniają zbocza, pozwalając owocom dojrzewać wolniej i rozwijać unikalne nuty. Ręczne zbiory w szczycie dojrzałości gwarantują, że każde ziarno zachowuje charakter terroir.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Współpracujemy bezpośrednio z plantatorami podzielającymi naszą pasję do jakości. Zapewniamy uczciwy handel i zrównoważone metody uprawy, chroniąc środowisko i źródła utrzymania rodzin na kolejne pokolenia.
                </p>
              </div>
              <div className="relative">
                <RawImg
                  image="https://www.amayatheme.redsun.design/roastery/wp-content/uploads/sites/2/2020/12/coffeebean-coffee-cup-black.jpg"
                  alt="Plantacja kawy w górskim krajobrazie"
                  className="w-full h-96 object-cover rounded-lg shadow-lg"
                />
                <div className="absolute inset-0 rounded-lg bg-[url('https://cdn.builder.io/api/v1/image/assets%2Faac221e636ad4ba0abbd522f36129bb5%2F827d8b1f30354a58ba4923dc25f695a3?format=webp')] bg-no-repeat bg-center bg-cover lg:bg-none lg:bg-gradient-to-t lg:from-gray-900/20 lg:to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 h-[500px] sm:h-[600px] lg:h-[853px]">
            <div className="relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage:
                    'url("https://www.amayatheme.redsun.design/roastery/wp-content/uploads/sites/2/2020/12/coffeebean-coffee-cup-black.jpg")',
                }}
              />
              <div className="absolute inset-0 bg-gray-900/20" />
              <div className="relative h-full flex items-center justify-center p-6 sm:p-8 lg:p-12">
                <div className="text-center text-white max-w-sm">
                  <div className="text-xs sm:text-sm font-medium uppercase tracking-widest mb-2 sm:mb-4 opacity-90">
                    Krok 1
                  </div>
                  <h4 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-medium mb-4 sm:mb-6">
                    Wybierz kawę
                  </h4>
                  <p className="text-sm sm:text-base mb-6 sm:mb-8 opacity-90 leading-relaxed">
                    Przejrzyj nasze kawy premium i wybierz mieszankę, którą chcesz spróbować za darmo.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage: 'url("https://www.amayatheme.redsun.design/roastery/wp-content/uploads/sites/2/2020/12/leaf.jpg")',
                }}
              />
              <div className="absolute inset-0 bg-gray-900/20" />
              <div className="relative h-full flex items-center justify-center p-6 sm:p-8 lg:p-12">
                <div className="text-center text-white max-w-sm">
                  <div className="text-xs sm:text-sm font-medium uppercase tracking-widest mb-2 sm:mb-4 opacity-90">
                    Krok 2
                  </div>
                  <h4 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-medium mb-4 sm:mb-6">
                    Dodaj do koszyka
                  </h4>
                  <p className="text-sm sm:text-base mb-6 sm:mb-8 opacity-90 leading-relaxed">
                    Po prostu dodaj wybraną kawę do koszyka. W ramach degustacji wysyłka i opakowanie są wliczone w cenę.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage:
                    'url("https://www.amayatheme.redsun.design/roastery/wp-content/uploads/sites/2/2020/12/coffeebean-iced-coffee-1.jpg")',
                }}
              />
              <div className="absolute inset-0 bg-gray-900/20" />
              <div className="relative h-full flex items-center justify-center p-6 sm:p-8 lg:p-12">
                <div className="text-center text-white max-w-sm">
                  <div className="text-xs sm:text-sm font-medium uppercase tracking-widest mb-2 sm:mb-4 opacity-90">
                    Krok 3
                  </div>
                  <h4 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-medium mb-4 sm:mb-6">
                    Odbierz kawę
                  </h4>
                  <p className="text-sm sm:text-base mb-6 sm:mb-8 opacity-90 leading-relaxed">
                    Złóż zamówienie i poczekaj na darmową próbkę. Doświadcz najwyższej jakości bez żadnych kosztów.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block text-xs sm:text-sm font-medium uppercase tracking-widest text-amber-400 mb-3 sm:mb-4">
                Sztuka palenia kawy
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-medium text-white mb-6">
                Rzemiosło idealnego palenia
              </h2>
              <div className="w-0.5 h-8 sm:h-10 bg-amber-400 mx-auto mb-8"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-20 h-20 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-serif font-medium mb-4">Profil jasnego palenia</h3>
                <p className="text-gray-300 leading-relaxed">
                  Jasne palenia zachowują naturalny charakter ziarna. Podkreślają nuty kwiatowe, owocową kwasowość i terroir każdej plantacji. Idealne dla osób ceniących czysty smak kawy.
                </p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v2.197A5.973 5.973 0 0110 16v-2a2 2 0 00-2-2 2 2 0 01-2-2 2 2 0 00-1.668-1.973z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-serif font-medium mb-4">Balans średniego palenia</h3>
                <p className="text-gray-300 leading-relaxed">
                  Złoty środek, w którym smak pochodzenia łączy się z rozwojem palenia. Średnie palenia oferują równowagę kwasowości, słodyczy i ciała, tworząc złożone profile smakowe.
                </p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-serif font-medium mb-4">Intensywność ciemnego palenia</h3>
                <p className="text-gray-300 leading-relaxed">
                  Wyraziste i pełne, ciemne palenia pokazują transformację ziarna podczas dłuższego procesu palenia. Charakteryzują się dymnymi nutami, mocnym ciałem i niższą kwasowością.
                </p>
              </div>
            </div>

            <div className="mt-12 p-8 bg-gray-800 rounded-lg">
              <h3 className="text-2xl font-serif font-medium text-center mb-6">Nasza filozofia palenia</h3>
              <p className="text-gray-300 text-center max-w-3xl mx-auto leading-relaxed">
                Każde palenie to dialog między naszym mistrzem a ziarnem. Wsłuchujemy się w dźwięk pierwszego pęknięcia, obserwujemy zmiany koloru i polegamy na doświadczeniu, aby uchwycić moment, w którym kawa osiąga pełnię potencjału. Dzięki temu każda paczka zapewnia wyjątkowe doznania od pierwszego łyku.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-medium text-gray-900 mb-4 sm:mb-6">
            Dlaczego darmowe degustacje?
          </h2>
          <div className="w-0.5 h-8 sm:h-10 bg-amber-600 mx-auto mb-6 sm:mb-8"></div>
          <p className="text-base sm:text-lg text-gray-600 mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed">
            Tak bardzo wierzymy w naszą kawę, że chcemy, abyś poznał ją bez ryzyka. Program degustacyjny pozwala znaleźć kawę dopasowaną do Twojego gustu, bez zobowiązań. Spróbuj zanim kupisz i odkryj swoją idealną filiżankę.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block text-xs sm:text-sm font-medium uppercase tracking-widest text-amber-600 mb-3 sm:mb-4">
                Korzyści z kawy
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-medium text-gray-900 mb-6">
                Coś więcej niż energia
              </h2>
              <div className="w-0.5 h-8 sm:h-10 bg-amber-600 mx-auto mb-8"></div>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Kawa to dar natury, który pobudza nie tylko zmysły, ale całe samopoczucie. Każda filiżanka dostarcza symfonię korzyści wspierających ciało i umysł.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Jasność umysłu</h3>
                <p className="text-gray-600 leading-relaxed">
                  Kawa wspiera funkcje poznawcze, poprawiając koncentrację, czujność i zdolności mentalne. Naturalna kofeina pobudza neuroprzekaźniki odpowiedzialne za skupienie.
                </p>
              </div>

              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Zdrowe serce</h3>
                <p className="text-gray-600 leading-relaxed">
                  Bogata w przeciwutleniacze kawa wspiera układ krążenia. Badania wskazują, że umiarkowane spożycie może zmniejszać stan zapalny i poprawiać krążenie.
                </p>
              </div>

              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.293l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Lepszy nastrój</h3>
                <p className="text-gray-600 leading-relaxed">
                  Kawa naturalnie wspiera wydzielanie dopaminy i serotoniny, które odpowiadają za dobre samopoczucie, pomagając redukować stres.
                </p>
              </div>

              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Wsparcie metabolizmu</h3>
                <p className="text-gray-600 leading-relaxed">
                  Kawa może zwiększać tempo metabolizmu i spalanie tłuszczu, wspierając energię przez cały dzień i poprawiając wydolność fizyczną.
                </p>
              </div>

              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732L14.146 12.8l-1.179 4.456a1 1 0 01-1.934 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732L9.854 7.2l1.179-4.456A1 1 0 0112 2z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Bogactwo przeciwutleniaczy</h3>
                <p className="text-gray-600 leading-relaxed">
                  Ziarna kawy są pełne silnych przeciwutleniaczy, które chronią komórki przed uszkodzeniami i wspierają długowieczność.
                </p>
              </div>

              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Społeczna więź</h3>
                <p className="text-gray-600 leading-relaxed">
                  Kawa tworzy chwile bliskości i rozmowy. Niezależnie czy w gronie znajomych, czy w ciszy, buduje relacje i uważność.
                </p>
              </div>
            </div>

            <div className="mt-12 text-center">
              <div className="bg-amber-50 p-8 rounded-lg max-w-4xl mx-auto">
                <h3 className="text-2xl font-serif font-medium text-gray-900 mb-4">Idealny rytuał dnia</h3>
                <p className="text-gray-600 leading-relaxed">
                  Poranna kawa to coś więcej niż napój – to intencja, chwila zatrzymania przed początkiem dnia. Każda starannie przygotowana filiżanka daje smak, klarowność i energię. Wszyscy zasługują na wyjątkową kawę, dlatego proponujemy darmową degustację.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <div className="w-0.5 h-8 sm:h-10 bg-amber-600 mx-auto mb-8 sm:mb-12"></div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-4">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="group block aspect-square overflow-hidden rounded-lg cursor-pointer">
                <RawImg
                  image={`https://www.amayatheme.redsun.design/roastery/wp-content/uploads/sites/2/sb-instagram-feed-images/${
                    i === 0
                      ? "120195602_249178153140668_4124167805856436187_nfull.jpg"
                      : i === 1
                      ? "119886667_102416571596524_8435132330489653478_nfull.jpg"
                      : "120132785_621075875245187_3739656102265052935_nfull.jpg"
                  }`}
                  alt="Post na Instagramie"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-gray-800 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block text-xs sm:text-sm font-medium uppercase tracking-widest text-amber-400 mb-3 sm:mb-4">
                Doznania smakowe
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-medium text-white mb-6">
                Poznaj swoją podróż smaków
              </h2>
              <div className="w-0.5 h-8 sm:h-10 bg-amber-400 mx-auto mb-8"></div>
              <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Każda kawa opowiada historię poprzez profil smakowy. Pozwól swoim kubkom smakowym odkryć różnorodność aromatów i odczuć, które czynią każdy łyk wyjątkowym.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
              <div>
                <h3 className="text-2xl font-serif font-medium text-white mb-6">Zrozumieć smaki kawy</h3>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  Smak kawy zależy od gleby, klimatu, wysokości upraw, metod obróbki i profilu palenia. Każdy z tych elementów wpływa na finalny aromat trafiający do filiżanki.
                </p>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  Profesjonalni degustatorzy korzystają z koła smaków, aby zidentyfikować nuty od owocowych po czekoladowe. Tworzą się one naturalnie w trakcie wzrostu i palenia, budując złożone warstwy smaku.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  Świadoma degustacja angażuje wszystkie zmysły: aromat, pierwsze wrażenie na języku, teksturę i finiszu. To pełne doświadczenie czyni poznawanie kawy sztuką.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-700 p-6 rounded-lg text-center">
                  <div className="w-12 h-12 bg-red-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.293l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <h4 className="font-semibold mb-2">Nuty owocowe</h4>
                  <p className="text-sm text-gray-300">Jagody, cytrusy, owoce pestkowe</p>
                </div>
                <div className="bg-gray-700 p-6 rounded-lg text-center">
                  <div className="w-12 h-12 bg-yellow-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </div>
                  <h4 className="font-semibold mb-2">Nuty kwiatowe</h4>
                  <p className="text-sm text-gray-300">Jaśmin, lawenda, róża</p>
                </div>
                <div className="bg-gray-700 p-6 rounded-lg text-center">
                  <div className="w-12 h-12 bg-amber-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h4 className="font-semibold mb-2">Nuty orzechowe</h4>
                  <p className="text-sm text-gray-300">Migdał, orzech laskowy, włoski</p>
                </div>
                <div className="bg-gray-700 p-6 rounded-lg text-center">
                  <div className="w-12 h-12 bg-amber-800 rounded-full mx-auto mb-4 flex itemsikations center justify-center">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <h4 className="font-semibold mb-2">Nuty czekoladowe</h4>
                  <p className="text-sm text-gray-300">Gorzka czekolada, kakao, karmel</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-700 p-8 rounded-lg">
              <h3 className="text-2xl font-serif font-medium text-center text-white mb-8">
                Profil cuppingu naszych kaw
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center">
                  <h4 className="text-lg font-semibold text-amber-400 mb-3">Kolumbia – ciemne palenie</h4>
                  <p className="text-sm text-gray-300 mb-2">
                    <strong>Aromat:</strong> bogata czekolada, karmel
                  </p>
                  <p className="text-sm text-gray-300 mb-2">
                    <strong>Smak:</strong> gorzka czekolada, brązowy cukier, delikatna pikantność
                  </p>
                  <p className="text-sm text-gray-300 mb-2">
                    <strong>Ciało:</strong> pełne, syropowe
                  </p>
                  <p className="text-sm text-gray-300">
                    <strong>Finisz:</strong> długi, dymny, słodki
                  </p>
                </div>
                <div className="text-center">
                  <h4 className="text-lg font-semibold text-amber-400 mb-3">Swiss Water – bezkofeinowa</h4>
                  <p className="text-sm text-gray-300 mb-2">
                    <strong>Aromat:</strong> orzechowy, lekko owocowy
                  </p>
                  <p className="text-sm text-gray-300 mb-2">
                    <strong>Smak:</strong> orzech laskowy, łagodna kwасowość, zbalansowany
                  </p>
                  <p className="text-sm text-gray-300 mb-2">
                    <strong>Ciało:</strong> średnie, gładkie
                  </p>
                  <p className="text-sm text-gray-300">
                    <strong>Finisz:</strong> czysty, delikatnie słodki
                  </p>
                </div>
                <div className="text-center">
                  <h4 className="text-lg font-semibold text-amber-400 mb-3">Palenie francuskie</h4>
                  <p className="text-sm text-gray-300 mb-2">
                    <strong>Aromat:</strong> dymny, prażony
                  </p>
                  <p className="text-sm text-gray-300 mb-2">
                    <strong>Smak:</strong> intensywny, przypalony, minimalna kwасowość
                  </p>
                  <p className="text-sm text-gray-300 mb-2">
                    <strong>Ciało:</strong> ciężkie, solidne
                  </p>
                  <p className="text-sm text-gray-300">
                    <strong>Finisz:</strong> długi, wyraźnie dymny
                  </p>
                </div>
                <div className="text-center">
                  <h4 className="text-lg font-semibold text-amber-400 mb-3">Mieszanka śniadaniowa</h4>
                  <p className="text-sm text-gray-300 mb-2">
                    <strong>Aromat:</strong> jasny, cytrusowy
                  </p>
                  <p className="text-sm text-gray-300 mb-2">
                    <strong>Smak:</strong> lekkie owoce, łagodna kwасowość, przyjazny profil
                  </p>
                  <p className="text-sm text-gray-300 mb-2">
                    <strong>Ciało:</strong> lekkie do średniego
                  </p>
                  <p className="text-sm text-gray-300">
                    <strong>Finisz:</strong> czysty, odświeżający
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 text-center">
              <div className="max-w-3xl mx-auto">
                <h3 className="text-2xl font-serif font-medium text-white mb-6">Rozwijanie podniebienia</h3>
                <p className="text-gray-300 leading-relaxed">
                  Podobnie jak degustacja wina czy czekolady, poznawanie kawy to umiejętność rozwijana z czasem. Zwróć uwagę na aromat przed pierwszym łykiem, obserwuj jak smak zmienia się wraz ze stygnięciem i korzystaj z opisów nut smakowych. Z praktyką odkryjesz niuanse, które sprawią, że każda filiżanka będzie osobistą historią.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block text-xs sm:text-sm font-medium uppercase tracking-widest text-amber-600 mb-3 sm:mb-4">
                Dziedzictwo kawy
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-medium text-gray-900 mb-6">
                Podróż przez wieki
              </h2>
              <div className="w-0.5 h-8 sm:h-10 bg-amber-600 mx-auto mb-8"></div>
            </div>

            <div className="space-y-16">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="order-2 lg:order-1">
                  <div className="flex items-center mb-4">
                    <div className="w-3 h-3 bg-amber-600 rounded-full mr-4"></div>
                    <span className="text-sm font-medium uppercase tracking-wider text-amber-600">Starożytna Etiopia</span>
                  </div>
                  <h3 className="text-2xl font-serif font-medium text-gray-900 mb-6">Legenda o Kaldim</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Historia zaczyna się w górskich rejonach Etiopii, gdzie pasterz o imieniu Kaldi zauważył, że jego kozy stają się niezwykle żywiołowe po zjedzeniu czerwonych jagód. Zaintrygowany spróbował ich sam i doświadczył energii, która na zawsze zmieniła świat.
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    Lokalni mnisi zaczęli przygotowywać napar, który pozwalał im czuwać podczas długich modlitw. Wieść o niezwykłej mocy kawy rozprzestrzeniła się po świecie, niosąc ze sobą obietnicę energii i wspólnych chwil.
                  </p>
                </div>
                <div className="order-1 lg:order-2">
                  <RawImg
                    image="https://www.amayatheme.redsun.design/roastery/wp-content/uploads/sites/2/2020/12/leaf.jpg"
                    alt="Początki kawy w etiopskich górach"
                    className="w-full h-80 object-cover rounded-lg shadow-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <RawImg
                    image="https://www.amayatheme.redsun.design/roastery/wp-content/uploads/sites/2/2020/12/coffeebean-iced-coffee-1.jpg"
                    alt="Historyczne kawiarnie Bliskiego Wschodu"
                    className="w-full h-80 object-cover rounded-lg shadow-lg"
                  />
                </div>
                <div>
                  <div className="flex items-center mb-4">
                    <div className="w-3 h-3 bg-amber-600 rounded-full mr-4"></div>
                    <span className="text-sm font-medium uppercase tracking-wider text-amber-600">XV wiek</span>
                  </div>
                  <h3 className="text-2xl font-serif font-medium text-gray-900 mb-6">Narodziny kawiarni</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Kawa dotarła przez Morze Czerwone do Jemenu, gdzie sufi wykorzystywali ją w rytuałach. Imperium Osmańskie pokochało kawę, а pierwsze kawiarnie w Stambule i Mekce stały się centrami dyskusji i życia towarzyskiego.
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    Te miejsca, nazywane „szkołami mędrców”, sprzyjały wymianie idei i narodzinom ruchów społecznych. Kawa stała się napojem łączącym ludzi i inspirującym do działania.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="order-2 lg:order-1">
                  <div className="flex items-center mb-4">
                    <div className="w-3 h-3 bg-amber-600 rounded-full mr-4"></div>
                    <span className="text-sm font-medium uppercase tracking-wider text-amber-600">XVII wiek</span>
                  </div>
                  <h3 className="text-2xl font-serif font-medium text-gray-900 mb-6">Europejskie przebudzenie</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Weneccy kupcy przywieźli kawę do Europy, gdzie początkowo budziła podejrzenia. Po błogosławieństwie papieża Klemensa VIII, rozprzestrzeniła się błyskawicznie. Londyńskie kawiarnie nazwano „uniwersytetami za pensa”.
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    Kolonialne mocarstwa zakładały plantacje w Azji i na Karaibach, rozwijając nowe odmiany i metody obróbki, które ukształtowały przyszłość kawy.
                  </p>
                </div>
                <div className="order-1 lg:order-2">
                  <RawImg
                    image="https://www.amayatheme.redsun.design/roastery/wp-content/uploads/sites/2/2020/12/coffeebean-coffee-cup-black.jpg"
                    alt="Rozkwit kultury kawowej w Europie"
                    className="w-full h-80 object-cover rounded-lg shadow-lg"
                  />
                </div>
              </div>

              <div className="bg-amber-50 p-8 rounded-lg">
                <div className="text-center mb-8">
                  <div className="flex items-center justify-center mb-4">
                    <div className="w-3 h-3 bg-amber-600 rounded-full mr-4"></div>
                    <span className="text-sm font-medium uppercase tracking-wider text-amber-600">Współczesność</span>
                  </div>
                  <h3 className="text-2xl font-serif font-medium text-gray-900 mb-6">Rewolucja trzeciej fali</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      Kawa ewoluowała od zwykłego napoju do sztuki. Ruch trzeciej fali traktuje ją jak wino, zwracając uwagę na pochodzenie, obróbkę i metody parzenia. Palarnie współpracują bezpośrednio z farmerami, dbając o jakość i zrównoważony rozwój.
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                      To podejście obejmuje cały łańcuch – od gleby po filiżankę. Każdy etap ma znaczenie, by uhonorować tradycję i jednocześnie wprowadzać innowacje.
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      Dziś kawa łączy ponad dwa miliardy ludzi w codziennym rytuale. Symbolizuje zrównoważony rozwój, społeczność i dążenie do doskonałości. W naszej palarni kontynuujemy tę tradycję, przesuwając granice jakości.
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                      Program degustacyjny pozwala Ci stać się częścią tej historii, doświadczając na własnej skórze wielowiekowej ewolucji kawy.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-gray-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-2xl mx-auto text-center bg-white rounded-lg p-8 sm:p-12 shadow-lg">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-medium text-gray-900 mb-4 sm:mb-6">
              Zostań na bieżąco
            </h3>
            <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8">
              Zapisz się na newsletter, aby otrzymywać aktualności AMAYA, unikalne oferty i dostęp do produktów limitowanych.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Wpisz adres e-mail"
                required
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-center sm:text-left"
              />
              <button
                type="submit"
                className="bg-gray-800 hover:bg-gray-900 text-amber-600 font-medium uppercase tracking-wide text-sm px-6 py-3 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-700 focus:ring-offset-2 whitespace-nowrap"
              >
                Zapisz się
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="bg-gray-800 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12 py-8 sm:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center lg:text-left">
              <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">O nas</h4>
              <ul className="space-y-2 text-xs uppercase tracking-wide">
                <li>
                  <a href="#content" className="hover:text-gray-300 transition-colors">
                    Informacje o degustacji
                  </a>
                </li>
                <li>
                  <a href="mailto:info@amayaroasting.com" className="hover:text-gray-300 transition-colors">
                    Kontakt
                  </a>
                </li>
                <li>
                  <a href="#content" className="hover:text-gray-300 transition-colors">
                    Wybór kaw
                  </a>
                </li>
              </ul>
            </div>

            <div className="text-center lg:text-left">
              <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">Śledź nas</h4>
              <div className="flex justify-center lg:justify-start space-x-4">
                <a
                  href="https://instagram.com/amayaroasting"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gray-300 transition-colors"
                >
                  <span className="sr-only">Instagram</span>
                  <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a
                  href="https://facebook.com/amayaroasting"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gray-300 transition-colors"
                >
                  <span className="sr-only">Facebook</span>
                  <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700">
          <div className="container mx-auto px-4 sm:px-6 lg:px-12 py-4 sm:py-6">
            <div className="flex flex-col sm:flex-row items-center justify-between text-xs uppercase tracking-wide">
              <div className="mb-4 sm:mb-0">© 2020 Amaya. Wszelkie prawa zastrzeżone.</div>
              <div className="mb-4 sm:mb-0">
                <RawImg
                  image="https://www.amayatheme.redsun.design/roastery/wp-content/uploads/sites/2/2021/02/Amaya-logo-white-1.png"
                  alt="Amaya Roastery"
                  className="h-8 w-auto"
                />
              </div>
              <div>ponieważ kochamy kawę</div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
