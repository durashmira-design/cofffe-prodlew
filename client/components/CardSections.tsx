export default function CardSections() {
  return (
    <div className="flex flex-col gap-3 md:gap-4">
      {/* First Row */}
      <div className="flex flex-col md:flex-row gap-3 md:gap-4">
        {/* Try Our Coffee Free Card */}
        <div className="flex-1 relative h-[250px] md:h-[500px] rounded-3xl overflow-hidden">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/e75b64b40c0f1f84ca37aed8b56c397a00c8e162?width=3994"
            alt="Tło darmowej kawy"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-4 mt-[91px] sm:mt-0">
            <h2 className="text-white font-archivo text-[28px] md:text-[64px] font-bold leading-[32px] md:leading-[68px] tracking-[-1px] md:tracking-[-2.5px] mb-2 md:mb-4">
              WYPRÓBUJ NASZĄ
            </h2>
            <h2 className="text-white font-archivo text-[28px] md:text-[64px] font-bold leading-[32px] md:leading-[68px] tracking-[-1px] md:tracking-[-2.5px] mb-2 md:mb-4">
              KAWĘ
            </h2>
          </div>
        </div>

        {/* Free Sample Offer Card */}
        <div className="w-full md:w-[500px] h-[300px] md:h-[500px] bg-grad-green rounded-3xl flex flex-col items-center pt-6 md:pt-12 relative bg-no-repeat bg-center bg-cover md:bg-none bg-[url('https://cdn.builder.io/api/v1/image/assets%2Fc645f7ad8ddf4135a50bb0effd13556f%2F9de29ca75a344482bb0683f72c76c0fb?format=webp')]">
          <div className="text-center mb-4 md:mb-6 px-4 md:px-8">
            <h3 className="text-[rgba(0,255,204,1)] sm:text-koffee-dark-blue font-inter text-[18px] md:text-[28px] font-bold leading-[22px] md:leading-[32px] tracking-[-0.5px] md:tracking-[-1px] mt-[-13px] sm:mt-0 pt-[6px] mb-[9px] sm:mb-2">
              ODBIERZ SWOJĄ PIERWSZĄ
            </h3>
            <h3 className="text-koffee-dark-blue font-inter text-[18px] md:text-[28px] font-bold leading-[22px] md:leading-[32px] tracking-[-0.5px] md:tracking-[-1px] mb-3">
              PACZKĘ KAWY
            </h3>
          </div>

          {/* Coffee Package Image */}
          <div className="flex-1 flex items-center justify-center">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2Ff64bc40f1c4d4850abb9819ffbf243a8%2Fd861bb7f4a334733ae3ff3618b94086b"
              alt="Darmowa paczka kawy"
              loading="lazy"
              decoding="async"
              className="w-[141%] max-w-[311px] h-[303px] object-contain mt-[-77px] pb-[13px]"
            />
          </div>
        </div>
      </div>

      {/* Second Row */}
      <div className="flex flex-col md:flex-row gap-3 md:gap-4 md:h-[500px]">
        {/* Coffee Benefits Card */}
        <div className="flex-1 relative h-[250px] md:h-full rounded-3xl overflow-hidden">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/6651fcdc6bb4ca1430abe7d5e06818bd2ef1ed03?width=2497"
            alt="Coffee preparation"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />

          {/* Benefits Text Overlay */}
          <div className="absolute top-4 md:top-8 left-4 md:left-8 right-4 md:right-8">
            <div className="w-full bg-white/95 backdrop-blur-sm rounded-2xl p-3 md:p-6 mt-8 sm:mt-[-18px] mr-[10px] ml-[2px] pb-[15px] sm:mr-0 sm:ml-0 sm:pb-3 md:pb-6">
              <h3 className="text-koffee-dark-blue font-archivo text-[16px] md:text-[28px] font-bold leading-[18px] md:leading-[32px] tracking-[-0.5px] md:tracking-[-1px] mb-2 md:mb-3">
                DLACZEGO MY
              </h3>
            </div>
          </div>

          {/* Circular Badge with text around border */}
          <div className="absolute bottom-4 md:bottom-8 right-4 md:right-8 w-[80px] md:w-[140px] h-[80px] md:h-[140px] bg-white rounded-full flex items-center justify-center">
            <div className="relative w-[70px] md:w-[120px] h-[70px] md:h-[120px]">
              {/* Circular text path */}
              <svg
                className="absolute inset-0 w-full h-full rotate-[131deg] mt-[-1px] mr-[-4px] ml-[2px] sm:mt-0 sm:mr-0 sm:ml-0"
                viewBox="0 0 175 175"
              >
                <defs>
                  <path
                    id="circle"
                    d="M 87.5, 87.5 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
                  />
                </defs>
                <text className="fill-koffee-brown text-[8px] md:text-[12px] font-archivo">
                  <textPath href="#circle" startOffset="0%">
                    SPRAWDŹ TERAZ • DARMOWA PRÓBKA • SPRAWDŹ TERAZ •
                  </textPath>
                </text>
              </svg>

              {/* Heart icon in center */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <svg
                  className="w-[14px] md:w-[24px] h-[12px] md:h-[20px]"
                  viewBox="0 0 34 30"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g clipPath="url(#clip0_1_3908)">
                    <path
                      d="M33.3281 10.238C33.3281 20.238 18.501 28.3323 17.8696 28.6666C17.7031 28.7561 17.5171 28.803 17.3281 28.803C17.1392 28.803 16.9531 28.7561 16.7867 28.6666C16.1553 28.3323 1.32812 20.238 1.32812 10.238C1.33077 7.88975 2.26478 5.63844 3.92525 3.97798C5.58571 2.31752 7.83702 1.38351 10.1853 1.38086C13.1353 1.38086 15.7181 2.64943 17.3281 4.79372C18.9381 2.64943 21.521 1.38086 24.471 1.38086C26.8193 1.38351 29.0706 2.31752 30.731 3.97798C32.3915 5.63844 33.255 7.88975 33.3281 10.238Z"
                      fill="#80604A"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_1_3908">
                      <rect
                        width="33"
                        height="29"
                        fill="white"
                        transform="translate(0.72998 0.5)"
                      />
                    </clipPath>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Worldwide Delivery Card */}
        <div className="flex-1 h-[250px] md:h-full bg-grad-purple rounded-3xl flex flex-col items-center justify-center overflow-hidden relative p-4 md:p-8">
          {/* Main Header */}
          <div className="text-center mb-4 md:mb-6 z-10">
            <h3 className="text-white font-archivo text-[20px] md:text-[36px] font-bold leading-[24px] md:leading-[40px] tracking-[-0.5px] md:tracking-[-1.5px] mb-2">
              DOSTAWA
            </h3>
            <h3 className="text-white font-archivo text-[20px] md:text-[36px] font-bold leading-[24px] md:leading-[40px] tracking-[-0.5px] md:tracking-[-1.5px] mb-3 md:mb-4">
              NA CAŁY ŚWIAT
            </h3>
            <div className="bg-koffee-magenta px-4 py-2 rounded-full inline-block mb-2 md:mb-3">
              <span className="text-koffee-purple font-inter text-[12px] md:text-[16px] font-bold">
                DARMOWA DOSTAWA
              </span>
            </div>
            <p className="text-white font-inter text-[9px] md:text-[13px] font-medium opacity-90 max-w-[200px] md:max-w-[300px]">
              Wysyłamy pod Twoje drzwi w dowolne miejsce na świecie.
              <span className="hidden md:inline"><br />Brak opłat za wysyłkę • Szybka dostawa międzynarodowa</span>
            </p>
          </div>

          {/* Animated ticker container - rotated */}
          <div className="absolute -rotate-[16deg] w-[800px] md:w-[1500px] h-[120px] md:h-[200px] flex flex-col gap-2 md:gap-3 opacity-30">
            {/* First ticker row */}
            <div className="flex items-center gap-2 md:gap-4 animate-scroll">
              <div className="bg-koffee-magenta px-2 md:px-4 py-2 md:py-3 rounded-full flex items-center gap-2 md:gap-4 whitespace-nowrap">
                <span className="text-koffee-purple font-inter text-sm md:text-2xl font-bold tracking-[-0.3px] md:tracking-[-0.72px]">
                  USA
                </span>
                <svg
                  className="w-[16px] md:w-[31px] h-[16px] md:h-[31px]"
                  viewBox="0 0 39 39"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12.5185 9.39898L18.7118 15.0008L24.5119 8.99236L22.7572 17.1572L30.861 19.1756L22.9117 21.738L25.2154 29.7648L19.0221 24.163L13.222 30.1714L14.9768 22.0066L6.87297 19.9882L14.8222 17.4258L12.5185 9.39898Z"
                    fill="#7322FF"
                  />
                </svg>
              </div>
              <div className="bg-koffee-magenta px-2 md:px-4 py-2 md:py-3 rounded-full flex items-center gap-2 md:gap-4 whitespace-nowrap">
                <span className="text-koffee-purple font-inter text-sm md:text-2xl font-bold tracking-[-0.3px] md:tracking-[-0.72px]">
                  EUROPA
                </span>
                <svg
                  className="w-[16px] md:w-[31px] h-[16px] md:h-[31px]"
                  viewBox="0 0 39 39"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12.5185 9.39898L18.7118 15.0008L24.5119 8.99236L22.7572 17.1572L30.861 19.1756L22.9117 21.738L25.2154 29.7648L19.0221 24.163L13.222 30.1714L14.9768 22.0066L6.87297 19.9882L14.8222 17.4258L12.5185 9.39898Z"
                    fill="#7322FF"
                  />
                </svg>
              </div>
              <div className="bg-koffee-magenta px-2 md:px-4 py-2 md:py-3 rounded-full flex items-center gap-2 md:gap-4 whitespace-nowrap">
                <span className="text-koffee-purple font-inter text-sm md:text-2xl font-bold tracking-[-0.3px] md:tracking-[-0.72px]">
                  AZJA
                </span>
                <svg
                  className="w-[16px] md:w-[31px] h-[16px] md:h-[31px]"
                  viewBox="0 0 39 39"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12.5185 9.39898L18.7118 15.0008L24.5119 8.99236L22.7572 17.1572L30.861 19.1756L22.9117 21.738L25.2154 29.7648L19.0221 24.163L13.222 30.1714L14.9768 22.0066L6.87297 19.9882L14.8222 17.4258L12.5185 9.39898Z"
                    fill="#7322FF"
                  />
                </svg>
              </div>
            </div>

            {/* Second ticker row with different items */}
            <div className="flex items-center gap-2 md:gap-4 animate-scroll-reverse">
              <div className="bg-koffee-blue border-2 border-koffee-magenta px-2 md:px-5 py-2 md:py-3 rounded-full">
                <span className="text-koffee-magenta font-inter text-sm md:text-2xl font-bold tracking-[-0.3px] md:tracking-[-0.72px]">
                  KANADA
                </span>
              </div>
              <div className="bg-koffee-blue border-2 border-koffee-magenta px-2 md:px-5 py-2 md:py-3 rounded-full">
                <span className="text-koffee-magenta font-inter text-sm md:text-2xl font-bold tracking-[-0.3px] md:tracking-[-0.72px]">
                  AUSTRALIA
                </span>
              </div>
              <div className="bg-koffee-blue border-2 border-koffee-magenta px-2 md:px-5 py-2 md:py-3 rounded-full">
                <span className="text-koffee-magenta font-inter text-sm md:text-2xl font-bold tracking-[-0.3px] md:tracking-[-0.72px]">
                  WIELKA BRYTANIA
                </span>
              </div>
              <div className="bg-koffee-blue border-2 border-koffee-magenta px-2 md:px-5 py-2 md:py-3 rounded-full">
                <span className="text-koffee-magenta font-inter text-sm md:text-2xl font-bold tracking-[-0.3px] md:tracking-[-0.72px]">
                  JAPONIA
                </span>
              </div>
              <div className="bg-koffee-blue border-2 border-koffee-magenta px-2 md:px-5 py-2 md:py-3 rounded-full">
                <span className="text-koffee-magenta font-inter text-sm md:text-2xl font-bold tracking-[-0.3px] md:tracking-[-0.72px]">
                  GLOBALNIE
                </span>
              </div>
            </div>
          </div>

          {/* Bottom info */}
          <div className="text-center z-10">
            <p className="text-white font-inter text-[10px] md:text-[14px] font-medium opacity-90">
              Nieważne, gdzie jesteś • Dostarczamy wszędzie
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
