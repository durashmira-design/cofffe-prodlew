import { memo } from "react";

function Newsletter() {
  return (
    <section className="bg-grad-green rounded-3xl py-24 px-4 cv-auto">
      <div className="max-w-[260px] sm:max-w-[520px] mx-auto text-center">
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-koffee-dark-blue font-inter text-[56px] font-bold leading-[60px] tracking-[-2.24px] mb-4">
            Bądźmy w kontakcie!
          </h2>
          <p className="text-koffee-dark-blue font-inter text-base font-semibold leading-6 opacity-70">
            Najnowsze oferty, wiadomości i smakołyki prosto na Twoją skrzynkę.
          </p>
        </div>

        {/* Newsletter Form */}
        <div className="relative">
          <div className="bg-white rounded-full p-2 sm:p-3 md:p-6 flex items-center gap-2 overflow-hidden">
            <input
              type="email"
              placeholder="Twój adres e‑mail"
              className="flex-1 min-w-0 bg-transparent text-koffee-text-gray font-inter text-xs sm:text-sm md:text-base font-normal outline-none placeholder:text-koffee-text-gray placeholder:text-xs sm:placeholder:text-sm md:placeholder:text-base"
            />
            <button className="bg-koffee-purple text-white font-inter text-xs sm:text-sm md:text-base font-bold leading-6 px-3 py-2 sm:px-4 sm:py-2.5 md:px-5 md:py-[14px] rounded-full hover:bg-opacity-90 transition-colors whitespace-nowrap">
              Zapisz się
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
export default memo(Newsletter);
