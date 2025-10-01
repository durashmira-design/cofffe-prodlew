export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  fullDescription: string;
  detailedDescription: string;
  origin: string;
  roastLevel: string;
  tastingNotes: string[];
  brewingTips: string;
  story: string;
  processingMethod: string;
  altitude: string;
  harvest: string;
  varietals: string[];
  intensity: number;
  acidity: number;
  body: number;
  sweetness: number;
}

export const products: Product[] = [
  {
    id: "kozmo",
    name: "Kozmo",
    description: "Kawa mielona, średnie palenie",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2Ff64bc40f1c4d4850abb9819ffbf243a8%2F06c1a0a65f064b6ea8032bef9875a374",
    fullDescription:
      "Nasza flagowa kolumbijska kawa o średnim paleniu oferuje bogate nuty czekolady i karmelu z wyraźnym, pomarańczowym finiszem. Uprawiana na wulkanicznych wyżynach Huili na wysokości 1700–1900 m n.p.m., zapewnia wyjątkową równowagę i złożoność.",
    detailedDescription:
      "Kozmo pochodzi z cenionego kolumbijskiego regionu Huila, gdzie wulkaniczne gleby i wysokie położenie tworzą idealne warunki do uprawy. Ziarna odmian Caturra i Castillo są poddawane starannej obróbce mytej z wydłużoną, 48‑godzinną fermentacją, co rozwija ich charakterystyczny profil smakowy. Nasze średnie palenie podkreśla naturalną słodycz kawy, zachowując jednocześnie żywą kwasowość. W filiżance pojawiają się nuty ciemnej czekolady przechodzące w karmelową słodycz, z finiszem skórki pomarańczy i akcentami orzecha laskowego. Pełne ciało i gładkie, długie wykończenie.",
    origin: "Kolumbijskie wyżyny – region Huila",
    roastLevel: "Średnie",
    tastingNotes: [
      "Ciemna czekolada",
      "Karmel",
      "Skórka pomarańczy",
      "Orzech laskowy",
      "Brązowy cukier",
      "Wanilia",
    ],
    brewingTips:
      "Najlepiej parzyć we French pressie lub metodą przelewową. Użyj proporcji 1:15 kawa:woda. Temperatura wody: 195–205°F. Czas parzenia: 4–6 min. Do espresso: proporcja 1:2, ekstrakcja 25–30 s. Stopień mielenia: średni do przelewu, drobny do espresso.",
    story:
      "Nazwa nawiązuje do bezkresnego kosmosu i symbolizuje nasze dążenie do gwiazd w sztuce palenia kawy. Mieszankę odkryliśmy podczas podróży naszej założycielki po kolumbijskich plantacjach, gdzie wysokość i klimat tworzą ziarna jak nie z tego świata. Historia zaczyna się w 2018 roku, gdy Maria Santos odwiedzała odległe góry Huili. Poznała tam Don Carlosa, trzeciego pokolenia plantatora, który eksperymentował z wydłużoną fermentacją inspirowaną metodami dziadka. Efektem była kawa tak wyjątkowa, że przywodziła na myśl nocne niebo – złożona, piękna i nieskończenie głęboka.",
    processingMethod: "Myta, fermentacja 48 h",
    altitude: "1700–1900 m n.p.m.",
    harvest: "Październik – luty",
    varietals: ["Caturra", "Castillo"],
    intensity: 7,
    acidity: 6,
    body: 8,
    sweetness: 8,
  },
  {
    id: "lunar",
    name: "Lunar",
    description: "Kawa mielona, jasne palenie",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2Ff64bc40f1c4d4850abb9819ffbf243a8%2F5fb790bfc5af4f7b87fe31edab940061",
    fullDescription:
      "IT'S OVERFLOWING Classic – NA POCZĄTKU BYŁA KLASYKA! To nie jest zwykły przelew — IT'S OVERFLOWING Classic to nasze pierwsze pour‑over, mieszanka, która uczyniła IT'S OVERFLOWING prawdziwą kawą przelewową. I pozostaje nią do dziś.",
    detailedDescription:
      "Tak według wielu smakuje idealny przelew — swobodna, inspirowana Brazylią kawa z odrobiną bardziej owocowych nut. To propozycja, która mówi: „witamy w świecie kaw specialty” — skusisz się, a potem zostaniesz na dłużej! Seria OVERFLOWING to proste rzeczy. Nie musisz liczyć klików na młynku — będzie pysznie, a do ekspresu przelewowego możesz wsypać ją bez wyrzutów sumienia — po prostu Effortless Specialty. Jej supermocami są łagodny smak i niska kwasowość. Nadaje się do wszystkich metod przelewowych: do ekspresu (Melitta, Moccamaster), Chemeksa, Aeropressa, V60, French pressa i innych. Będzie pysznie! Niska kwasowość i delikatna, czekoladowa słodycz — po prostu bardzo dobra kawa. Skład: Brazil Cerrado, Minas Gerais (natural), kawy specialty o owocowym profilu.",
    origin: "Brazylijski Cerrado – Minas Gerais",
    roastLevel: "Jasne",
    tastingNotes: [
      "Czekoladowa słodycz",
      "Łagodny smak",
      "Niska kwasowość",
      "Owocowy profil",
      "Delikatna",
      "Zrównoważona",
    ],
    brewingTips:
      "Idealna do przelewu, V60 lub Chemeksa. Użyj proporcji 1:16 kawa:woda. Temperatura wody: 185–195°F. Czas parzenia: 3–4 min dla optymalnej ekstrakcji. Stopień mielenia: średnio‑drobny. Najlepiej użyć czajnika z wylewką typu gęsia szyja i zrobić preinfuzję 30 s.",
    story:
      "Ta kawa to początek naszej przygody z przelewem. IT'S OVERFLOWING Classic była naszą pierwszą mieszanką, która naprawdę oddała smak idealnego przelewu. Brazylijskie pochodzenie daje komfort i znajomość, a starannie zbalansowany profil wita nowych w świecie kaw specialty.",
    processingMethod: "Naturalna",
    altitude: "1000–1200 m n.p.m.",
    harvest: "Maj – wrzesień",
    varietals: ["Bourbon", "Catuai"],
    intensity: 4,
    acidity: 3,
    body: 5,
    sweetness: 7,
  },
  {
    id: "the-one",
    name: "The One",
    description: "Kawa mielona, średnie palenie",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2Ff64bc40f1c4d4850abb9819ffbf243a8%2F79ed364ba12f4c28b00dc5a567a1b951",
    fullDescription:
      "IT'S OVERFLOWING Flower – A oto kwiat dla Ciebie! Lekka, zwiewna i solidna. IT'S OVERFLOWING Flower to nasza Etiopia w codziennym wydaniu.",
    detailedDescription:
      "Nigdy się nie nudzi i nie znika — zawsze znajdziesz ją u nas w tym samym, kwiatowo‑herbacianym profilu. Kawa z klasą, czysta w smaku — ale bez obaw, są w niej też tańczące cytrusy i słodkie owoce! Seria OVERFLOWING to prostota. Nie musisz skrupulatnie liczyć klików — i tak będzie pysznie, a do przelewowego ekspresu wsypiesz ją bez wyrzutów sumienia — po prostu Effortless Specialty. Jej supermocami są przystępność i dostępność. Kawa będzie przyjemna i powtarzalna, więc łatwo przyzwyczaisz się do jej codziennego smaku. Kwiatowy aromat z bukietem lepszym niż wiele bukietów. Lekkie, herbaciane body, elegancki smak i ten zapach! W filiżance: czarna herbata, miód, cytrusy i mnóstwo kwiatów. Skład: Ethiopia Yirgacheffe (washed).",
    origin: "Etiopskie wyżyny – region Yirgacheffe",
    roastLevel: "Jasne",
    tastingNotes: [
      "Kwiatowy aromat",
      "Czarna herbata",
      "Miód",
      "Owoce cytrusowe",
      "Kwiaty",
      "Herbaciane body",
    ],
    brewingTips:
      "Wszechstronne metody parzenia — świetna do ekspresów przelewowych, espresso lub cold brew. Proporcje: 1:15 na gorąco, 1:8 do cold brew. Temperatura wody: 195–205°F. Mielenie: średnie do przelewu, drobne do espresso, grube do cold brew.",
    story:
      "IT'S OVERFLOWING Flower wnosi elegancję etiopskiej kawy do codziennej rutyny. To kwiatowe arcydzieło to nasza obietnica, że wyjątkowa etiopska kawa będzie przystępna i powtarzalna — każdego dnia ten sam piękny, herbaciany profil.",
    processingMethod: "Myta",
    altitude: "1900–2300 m n.p.m.",
    harvest: "Listopad – styczeń",
    varietals: ["Ethiopian Heirloom"],
    intensity: 4,
    acidity: 8,
    body: 7,
    sweetness: 8,
  },
  {
    id: "artem",
    name: "Artem",
    description: "Kawa mielona, jasne palenie",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2Ff64bc40f1c4d4850abb9819ffbf243a8%2Faadea1c7cecb44059abaa28d6d19c7da",
    fullDescription:
      "Wyjątkowa kenijska AA o jasnym paleniu z wulkanicznych stoków hrabstwa Nyeri. Ta znakomita kawa single origin ukazuje słynną, porzeczkową i „winną” kwasowość Kenii dzięki tradycyjnej, podwójnej fermentacji.",
    detailedDescription:
      "Artem to najwyższej klasy ziarna kenijskie AA z żyznych, wulkanicznych gleb u stóp Mount Kenya, uprawiane na wysokości 1700–2000 m n.p.m. Cenione odmiany SL28 i SL34 są tradycyjnie myte i poddawane podwójnej fermentacji, co podkreśla klarowność i żywość smaku. Jasne palenie zachowuje naturalną kwasowość i złożoną aromatykę. W filiżance eksplozja czarnej porzeczki i nut „czerwonego wina”, następnie owoce tropikalne i grejpfrutowa świeżość. Czyste, chrupkie zakończenie — esencja legendarnego charakteru kaw z Kenii.",
    origin: "Kenia AA – hrabstwo Nyeri",
    roastLevel: "Jasne",
    tastingNotes: [
      "Czarna porzeczka",
      "Winna kwasowość",
      "Owoce tropikalne",
      "Czyste zakończenie",
      "Czerwone wino",
      "Grejpfrut",
    ],
    brewingTips:
      "Idealna do metod manualnych, takich jak V60 czy Kalita Wave. Proporcja 1:17 kawa:woda. Temperatura wody: 190–200°F. Zalecana powolna, kolista technika nalewania. Preinfuzja 45 s, następnie równomierne dolewanie. Całkowity czas parzenia: 4–5 min.",
    story:
      "Nazwa nawiązuje do greckiej bogini Artemidy, opiekunki natury — Artem celebruje naturalne piękno kawy w najczystszej postaci. Ziarna rosną na wysokości ok. 1800 m n.p.m. w regionie Nyeri w Kenii, gdzie wulkaniczne gleby i idealny klimat tworzą wyjątkową kawę. Współpracę ze spółdzielnią Tekangu Coffee Farmers Cooperative Society rozpoczęliśmy w 2019 roku i od tego czasu ściśle współdziałamy, by udoskonalać procesy obróbki i zapewniać uczciwe ceny.",
    processingMethod: "Myta, podwójna fermentacja",
    altitude: "1700–2000 m n.p.m.",
    harvest: "Październik – grudzień",
    varietals: ["SL28", "SL34"],
    intensity: 6,
    acidity: 10,
    body: 6,
    sweetness: 6,
  },
  {
    id: "naiss",
    name: "Naiss",
    description: "Kawa mielona, średnie palenie",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2Ff64bc40f1c4d4850abb9819ffbf243a8%2Fb1042dd872784115b1ddc4bec01f8c75",
    fullDescription:
      "Honduras — kawa single origin o średnim paleniu z prestiżowego regionu Marcala. Obróbka honey dla podbicia słodyczy; w smaku brązowy cukier, kakao i czerwone jabłko w znakomitej równowadze.",
    detailedDescription:
      "Naiss pochodzi z prestiżowego regionu Marcala w Hondurasie, z wysokości 1350–1500 m n.p.m. (departamenty La Paz i Intibucá). Rodzinne farmy uprawiają odmiany Bourbon, Catuai i Pacas, korzystając z tradycyjnych metod przekazywanych z pokolenia na pokolenie. Unikalna obróbka honey usuwa skórkę owocu, pozostawiając podczas suszenia warstwę mucylagu, co zwiększa słodycz i pełnię smaku. Średnie palenie równoważy naturalne cechy kawy, rozwijając bogatą karmelizację. W filiżance: słodycz brązowego cukru i kakao, następnie świeżość czerwonego jabłka, szczypta cynamonu, miodowe nuty i migdałowe zakończenie. Średnio‑pełne body, świetna głębia i złożoność.",
    origin: "Honduras – region Marcala",
    roastLevel: "Średnie",
    tastingNotes: [
      "Brązowy cukier",
      "Kakao",
      "Red Apple",
      "Cynamon",
      "Miód",
      "Migdał",
    ],
    brewingTips:
      "Świetna do espresso lub klasycznego przelewu. Proporcje: 1:15 do przelewu, 1:2 do espresso. Temperatura wody: 200–205°F. Czas ekstrakcji espresso: 25–30 s. Do przelewu: mielenie średnie i 4–6 min parzenia.",
    story:
      "Naiss zrodziła się z chęci połączenia tradycji z innowacją. Ziarna z rodzinnych farm regionu Marcala to pokolenia doświadczenia w uprawie kawy połączone z naszą nowoczesną filozofią palenia. Nazwa „Naiss” pochodzi od francuskiego „naissance” — narodziny/początek — i symbolizuje renesans jakości honduraskiej kawy.",
    processingMethod: "Obróbka honey",
    altitude: "1350–1500 m n.p.m.",
    harvest: "Grudzień – marzec",
    varietals: ["Bourbon", "Catuai", "Pacas"],
    intensity: 7,
    acidity: 6,
    body: 8,
    sweetness: 9,
  },
  {
    id: "krishna",
    name: "Krishna",
    description: "Kawa mielona, jasne palenie",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2Ff64bc40f1c4d4850abb9819ffbf243a8%2F89720bf310f543769d0857054414880c",
    fullDescription:
      "HAYB – Ethiopia Bule Hora Ziarna do kawy filtrowej – 100% Arabica. Gatunek drzewa kawowego obejmujący ponad 140 odmian, stanowiący dwie trzecie światowej produkcji. W porównaniu z Robustą zawiera mniej kofeiny i dwa razy więcej cukrów, co przekłada się na smak.",
    detailedDescription:
      "Ziarna oferują łagodne, kwiatowe i owocowe nuty oraz przyjemną słodycz. 100% Arabica to popularny wybór dla szukających delikatnej kawy bez wyczuwalnej goryczy. Kawa specialty z Etiopii, palona w warszawskiej palarni HAYB. Jasne palenie, idealne do ekspresów filtracyjnych, dripperów, Chemeksa, AeroPressu, French pressa i innych alternatyw. W profilu smakowym: owoce leśne, port i owoce tropikalne. Kraj pochodzenia: Etiopia, region: Guji, metoda obróbki: Anaerobic Natural 96 h, odmiana: Heirloom, wysokość upraw: 1950 m n.p.m., ocena cuppingowa: 88/100.",
    origin: "Etiopskie wyżyny – region Guji",
    roastLevel: "Jasne",
    tastingNotes: [
      "Owoce leśne",
      "Port",
      "Owoce tropikalne",
      "Nutki kwiatowe",
      "Przyjemna słodycz",
      "Łagodna",
    ],
    brewingTips:
      "Idealna do French pressa lub kawy po turecku. Użyj proporcji 1:14 kawa:woda. Temperatura wody: 195–205°F. Czas zaparzania 4–5 min dla pełnego rozwoju smaku. Świetna także do cold brew — proporcja 1:8 i maceracja 12–24 h.",
    story:
      "HAYB – Ethiopia Bule Hora to szczyt etiopskiego rzemiosła kawowego. Ziarna pochodzą z regionu Guji, słynącego z jednych z najlepszych kaw na świecie. Anaerobowa, naturalna obróbka tworzy unikalne związki smakowe, które podkreślają terroir tego niezwykłego regionu na wysokości 1950 m n.p.m.",
    processingMethod: "Naturalna anaerobowa 96 h",
    altitude: "1950 m n.p.m.",
    harvest: "Październik – styczeń",
    varietals: ["Ethiopian Heirloom"],
    intensity: 4,
    acidity: 7,
    body: 5,
    sweetness: 8,
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function getAllProducts(): Product[] {
  return products;
}
