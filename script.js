// DOM Elementlerini Seçme
const questionContainerElement = document.getElementById('quiz-container');
const questionElement = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const resultsContainerElement = document.getElementById('results-container');
const scoreElement = document.getElementById('score-text');
const restartButton = document.getElementById('restart-btn');

// Soruları ve Cevapları Tanımlama (Çocuk Sağlığı 2. Döngü 4. Grup Sınavı)
const questions = [
  {
    "qNumber": "1",
    "question": "Aşağıdakilerden hangisi tip 1 diyabette tanı anında öncelikle beklenen semptomlardan değildir?",
    "options": [
      "Büyümede duraksama",
      "Poliüri",
      "Polidipsi",
      "Polifaji",
      "Kilo kaybı"
    ],
    "correctAnswer": "Büyümede duraksama"
  },
  {
    "qNumber": "2",
    "question": "Aşağıdakilerden hangisi hipokalsemi bulgularından değildir?",
    "options": [
      "EKG'de kısa QT",
      "Kardiyak kontraktilite bozukluğu",
      "Tetani",
      "Konvülsiyon",
      "Chvostek bulgusu"
    ],
    "correctAnswer": "EKG'de kısa QT"
  },
  {
    "qNumber": "3",
    "question": "Aşağıdakilerden hangisi endotrakeal yolla uygulanamaz?",
    "options": [
      "Amiodaron",
      "Adrenalin",
      "Lidokain",
      "Vasopressin",
      "Nalokson"
    ],
    "correctAnswer": "Amiodaron"
  },
  {
    "qNumber": "4",
    "question": "Febril Konvulzyonla ile ilişkili ağağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Febril nöbetler, Parietal lop epilepsi gelişimi ile ilişkilidir",
      "Bir yaşın altında, sık ve uzun süreli febril konvulzyon geçiren bir çocukta, dravet sendromu olabileceği düşünülerek genetik tetkik yapılmalıdır",
      "Ateşli halde nöbet geçiren bir çocukta menenjit tanısı kondu. Bu olğu febril konvulzyon olarak değerlendirilmemelidir",
      "Genel görüş, febril konvulzyonlarda yaş aralığı, 6 ay -120 ay arasıdır",
      "Ailede epilepsi tanılı olguların olması, 4 yaşından büyük iken ateşli nöbetin başlaması, komplike febril konvülzyon varlığı, epilepsi gelişimi açısından risk faktörüdür"
    ],
    "correctAnswer": "Febril nöbetler, Parietal lop epilepsi gelişimi ile ilişkilidir"
  },
  {
    "qNumber": "5",
    "question": "Çocukluk çağı epileptik sendromları ile ilişkili aşağıdaki cümlelerden hangisi doğrudur?",
    "options": [
      "Landau-Kleffner Sendromu, sözel işitsel ağnozi gelişibilen, bu özelliği ile otizm ile karışabilen bir çocukluk çağı epileptik sendromudur",
      "Absans epilepsi, yaş ilişkili kendini sınırlayan bir sendromdur, ancak bazı olğularda nöropsikiyatrik yetersizlik oluşturması, özellikle dikkat eksikliği gelişimi önemli bir sorun olabilir",
      "ESES epileptik sendromu, bir oksipital lop epilepsisidir. Baş ağrısı, ani görme probleri semptomları oluşturabilir. Bu bulgularla nadiren migren ile karıştırılabilen bir çocukluk çağı epileptik sendromudur",
      "West sendromu, süt çocukluğu döneminde düzelebilen, genellikle iyi huylu olarak bilinen bir epilepsi türüdür",
      "Rolandik Epilepside, EEG de 3 Hz diken dalga deşarjı ile tanınabilen, çocukluk çağı epieptik sendromlarından biridir"
    ],
    "correctAnswer": "Landau-Kleffner Sendromu, sözel işitsel ağnozi gelişibilen, bu özelliği ile otizm ile karışabilen bir çocukluk çağı epileptik sendromudur"
  },
  {
    "qNumber": "6",
    "question": "Non-Epileptik paroksismal durumlardan biri olan senkop ile ilişkili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "En sık süt çocukluğu döneminde görülen, vazovagal kaynaklı bir durumdur",
      "Geçici ve yaygın serebral hipoperfüzyon sonucu oluşur",
      "Ani şuur ve tonus kaybı, düşme ve kısa sürede kendine gelme şeklinde kendini gösterir",
      "Öncesinde baş dönmesi, göz kararması, halsizlik, solukluk, bulantı, soğuk terleme, çarpıntı gibi otonomik bulgular, görme bulanıklığı ve İşitme kaybı görülebilir",
      "Kısa senkop ataklarında konfüzyon birkaç dakika sürer, uzun ve çok sık oluyorsa uzun QT sendromu olasılığı düşünülmelidir"
    ],
    "correctAnswer": "En sık süt çocukluğu döneminde görülen, vazovagal kaynaklı bir durumdur"
  },
  {
    "qNumber": "7",
    "question": "Denver 2 gelişim testi hangi alanda çocukları ölçer?",
    "options": [
      "öfke kontrolü kendine zarar verem alanında",
      "otizm farkınadalık alanında",
      "Dil gelişimi alanında",
      "Dikkat eksikliği ve hiperaktivite gelişimi alanında",
      "kaygı ve psikozun erken tanı alanında"
    ],
    "correctAnswer": "öfke kontrolü kendine zarar verem alanında"
  },
  {
    "qNumber": "8",
    "question": "Aşağıdakilerin hangi eşleşme yanlıştır?",
    "options": [
      "18 aylık bebek- artık destekli oturabilir",
      "vertikal tutuş- hipotoni açısından bilgi verir",
      "dilde fasikülasyon- SMA tip1",
      "3 aylık bebek - başını dik tutabilir",
      "8 aylık bebek- destekli oturabilir"
    ],
    "correctAnswer": "18 aylık bebek- artık destekli oturabilir"
  },
  {
    "qNumber": "9",
    "question": "Aşağıdakilerden hangisi çocukluk çağında nöromuskuler hastalık belirteçlerinden birisi değildir?",
    "options": [
      "Klonus varlığı",
      "Gastrokinemius hipertrofisi",
      "Ördekvari yürüyüş",
      "Kolay yorulma",
      "Dilde fasikülasyon"
    ],
    "correctAnswer": "Klonus varlığı"
  },
  {
    "qNumber": "10",
    "question": "Hareket bozuklukları ile ilgili aşağıda verilenlerden hangisi doğrudur?",
    "options": [
      "Boynunu istemsiz ve zorlayıcı bir şekilde sağa doğru döndürdüğü için acile getirilen bir çocukta neden antiemetik kullanımına bağlı geçici bir distonik reaksiyon olabilir",
      "Vücudun bir bölümünün ya da hepsinin kısa süreli şok benzeri ani silkinme hareketine miyoklonus denir, özellikle akut romatizmal ateşin uzun dönem nörolojik komplikasyonu olarak bilinir",
      "Serebral palsinin ataksik formunda yaş ilerledikçe semptomlar oturur, özellikle alt ekstremitelerde tonus artışı belirginse, bu tipine diplejik ataksik serebral palsi denir",
      "Özellikle bazal ganglialarda bulunan inhibe edici merkezler belirli bir nedenle hasar gördüğünde negatif belirtilerin öne çıktığı hipokinetik hareket bozuklukları ortaya çıkar",
      "Tik bozukluğu rastgele vücudun farklı yerlerinde ortaya çıkan hareketlerden oluşur, istemli olarak baskılanamaz ve bazen hastanın yürümesini bozacak kadar şiddetli olabilir"
    ],
    "correctAnswer": "Boynunu istemsiz ve zorlayıcı bir şekilde sağa doğru döndürdüğü için acile getirilen bir çocukta neden antiemetik kullanımına bağlı geçici bir distonik reaksiyon olabilir"
  },
  {
    "qNumber": "11",
    "question": "Nörolojik muayenesini yaptığınız bir çocukta pozitif bulgu ve işaret ediyor olabileceği nörolojik problem eşleştirmelerini yapın\na. Anizokori\nb. sol kolda ve bacakta 4/5 kuvvet varlığı\nc. yüzün sağ yarısında, gövdenin sağında, sağ kol ve bacakta duyu kaybı\nd. Dismetri ve nistagmus varlığı\ne. Tonus artışı, klonus varlığı\n1. Serebellumu etkileyen lezyon, infarkt ya da otoimmün bir olay\n2. Santral sinir sisteminin 1. motor nöronlarını etkileyen hipoksi ya da intrakranial tutulum\n3. Üçüncü sinire bası yapan yer kaplayıcı lezyon\n4. Sol hemisferde veya talamusta infarkt/kanama\n5. Sağ hemisferde infarkt/kanama",
    "options": [
      "a-3, b-5, c-4, d-1, e-2",
      "a-3, b-4, c-5, d-1, e-2",
      "a-2, b-5, c-4, d-1, e-3",
      "a-5, b-3, c-2, d-1, e-4",
      "a-1, b-5, c-4, d-3, e-2"
    ],
    "correctAnswer": "a-3, b-5, c-4, d-1, e-2"
  },
  {
    "qNumber": "12",
    "question": "Santral sinir sistemi konjenital malformasyonları ve takip etmemiz gereken eşlik edebilecek problem eşleştirmelerinden hangisi doğrudur?",
    "options": [
      "Makrosefali özellikle de dismorfik bir görünüm ve hipotoni, nöbet gibi nörolojik problemlere ilaveten mevcutsa metabolik hastalıklar açısından değerlendirilmelidir",
      "Meningosel eşlik eden işeme disfonksiyonu varlığında vezikoüreteral reflüye ve sonrasında böbrek yetmezliğine neden olabilir",
      "Anensefali kraniumun hernie olması olup özellikle oksipital bölgede sık görülmekle birlikte ikinci sıklıkta frontal bölgede daha nadiren sfenoidal kemikte izlenebilir",
      "Dandy-Walker malformasyonu ile gelen bir hastada en sık başvuru şekli, serebellar tonsillerin herniasyonu nedeni ile BOS dolaşım bozukluğu ve eşlik eden baş ağrıları olabilir",
      "Dermal sinüs, filum terminalenin normalden daha kalın olmasıdır ve karşımıza çıkan klinik problem bazen parmak ucu yürüme, bacaklarda uyuşma olabilir"
    ],
    "correctAnswer": "Makrosefali özellikle de dismorfik bir görünüm ve hipotoni, nöbet gibi nörolojik problemlere ilaveten mevcutsa metabolik hastalıklar açısından değerlendirilmelidir"
  },
  {
    "qNumber": "13",
    "question": "İki yaşında ağır ishal yakınması ile başvuran hastanın bikarbonat düzeyi 8 mmol/L ölçülmüştür. On bir kg ağırlığında olan hastanın bikarbonat defisiti kaç mmol'dür?",
    "options": [
      "26,4",
      "16,2",
      "36,8",
      "18,6",
      "24,2"
    ],
    "correctAnswer": "26,4"
  },
  {
    "qNumber": "14",
    "question": "Reflü nefropatisi nedeniyle izlemekte olduğumuz böbrek fonksiyonları bozuk, Evre3b KBH hastasında hipertansiyon saptanmıştır. Tedavi seçeneğiniz hangisidir?",
    "options": [
      "Anjiyotensin konverting enzim inhibitörü başlarım ve tuz kısıtlaması öneririm.",
      "Etyolojide hipervolemi düşünerek furosemid (diüretik) veririm.",
      "Hiperkalemi riski nedeniyle ACE inhibitörü tercih etmem, kalsiyum kanal blokeri başlarım",
      "Protein kısıtlaması öneririm ve kalsiyum kanal blokeri başlarım",
      "Tiazid diüretiği başlarım ve tuz kısıtlaması öneririm."
    ],
    "correctAnswer": "Anjiyotensin konverting enzim inhibitörü başlarım ve tuz kısıtlaması öneririm."
  },
  {
    "qNumber": "15",
    "question": "Üç günden beri sarı, bol sulu, kan veya mukus içermeyen ishali ve beslenmede azalma, aralıklı kusma yakınması olan beş aylık bebeğin fizik incelemesinde fontaneli ve göz küreleri çökük, mukozaları kuru, cilt turgoru (elastikiyeti) azalmış, idrarı koyu sarı ve miktarı azalmış, vital bulguları normal sınırlarda olduğunu saptadınız. Aşağıdakilerden hangisini uygularsınız?",
    "options": [
      "Orta dehidratasyona ve oligüriye yönelik defisit (eksik tamamlama) sıvı tedavisi planlarım. İdame (devam) sıvısını ve izlemimde ishal/kusma ile kaybettiği sıvıları da ilaveten veririm.",
      "Orta dehidratasyona yönelik defisit (eksik tamamlama) sıvı tedavisi planlarım. İlaveten idame (devam) sıvısı vermem. İntravenöz yoldan veririm. Oral beslenmeye ara veririm.",
      "Ağır dehidratasyona yönelik defisit (eksik tamamlama) tedavisi planlarım. Dışkı kültürünü alırım. Antibiyotik başlarım.",
      "Dehidratasyona bağlı hipovolemik şok düşünürüm. 20 ml/kg %0.9 NaCl intravenöz yoldan yarım saatte veririm. Dehidratasyon bulguları devam ediyorsa aynı tedaviyi tekrarlarım.",
      "Hafif dehidratasyona yönelik defisit (eksik tamamlama) sıvı tedavisi planlarım İdame (devam) sıvısını ve ilaveten başvurudan sonra ishal/kusma ile çıkardığı sıvıları intravenöz olarak veririm. Anne sütünü keserim."
    ],
    "correctAnswer": "Orta dehidratasyona ve oligüriye yönelik defisit (eksik tamamlama) sıvı tedavisi planlarım. İdame (devam) sıvısını ve izlemimde ishal/kusma ile kaybettiği sıvıları da ilaveten veririm."
  },
  {
    "qNumber": "16",
    "question": "Aşağıdakilerden hangisi tümör lizis sendromu tedavisi için en doğru yaklaşımdır?",
    "options": [
      "Aralıklı kan eletrolitleri, idrar pH takibi yapılması",
      "Kısıtlı mayi verilmesi, idrar çıkışına göre mayisinin ayarlanması",
      "Mayi içine elektrolit olarak potasyum, kalsiyum ve fosfor eklenmesi",
      "Ürik asit yüksekliği için bikarbonat verilmesi",
      "Hemogram, İdrar Ph takibi ve monitorizasyonla takip edilmesi"
    ],
    "correctAnswer": "Aralıklı kan eletrolitleri, idrar pH takibi yapılması"
  },
  {
    "qNumber": "17",
    "question": "Kanlı idrar ve gözlerde şişlik yakınması ile gelen sekiz yaşında erkek çocuğun muayenesinde vücut ısısı 36.7 C, takipneik, taşikardik ve hipertansif olduğunu saptadınız. Oskültasyonda akciğer bazallerinde raller duyuluyor. Bacaklarında hafif ödemi de var. Hastanızda bu bulguların tümüne sebep olan primer tanınız hangisi olabilir?",
    "options": [
      "Akut glomerülonefrit",
      "Akciğer enfeksiyonu, pnömoni",
      "Konjestif kalp yetmezliği",
      "Pulmoner ödem",
      "Nefrotik sendrom"
    ],
    "correctAnswer": "Akut glomerülonefrit"
  },
  {
    "qNumber": "18",
    "question": "3 yaşında kız hasta vücudunda morarma şikayeti ile başvurdu. Daha önceden şikayeti olmayan hastanın fizik muayenesinde purpura dışında bulgusu yoktu. Bakılan kan değerlerinde Hb 10.8 gr/dl MCV 60 fl, Beyaz küre 6500/mm3 trombosit 5000/mm3, ferritin sonucu 25 ug/L, bilirubin 0.5/0.2, LDH 250 U/L. Periferik yaymasında hipkrom mikrositer eritrositler, % 60 nötrofil, % 40 lenfosit, nadir trombosit izlendi. Bu hasta için aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Ayırıcı tanıda immun trombositopeni düşünülmelidir",
      "Demir eksikliği anemisi vardır",
      "Trombositopeni veLDH yüksekliği olduğu için malignite ayırıcı tanısı yapılmalıdır",
      "Hb düşüklüğü için kemik iliği aspirasyonu yapılmalıdır",
      "Trombosit düşüklüğü için trombosit verilip takip edilmelidir"
    ],
    "correctAnswer": "Ayırıcı tanıda immun trombositopeni düşünülmelidir"
  },
  {
    "qNumber": "19",
    "question": "Hidronefroz öyküsü olan 3 aylık erkek bebek ateş yakınmasıyla başvuruyor. Fizik incelemede genel durumu orta, biraz huzursuz, ateş 39C diğer fizik inceleme bulguları normal. Tam kan sayımında lökositoz ve biyokimyasal incelemelerde CRP yüksek, böbrek fonksiyon testleri normal. İdrar tahlilinde bol lökosit ve lökosit silendiri görülüyor. Bu hasta için en doğru yaklaşım aşağıdakilerden hangisidir?",
    "options": [
      "Sonda ile idrar kültürü alırım ve seftriakson başlarım. İzleminde proflaktik antibiyotik ve öncelikle VCUG planlarım. Gelecek izleminde DMSA'da planlarım.",
      "Sonda ile idrar kültürü alırım ve sefiksim tedavisi başlarım. İzleminde proflaksiye alırım ve DMSA çekerim. DMSA'da sorun varsa VCUG planlarım.",
      "Suprapubik aspirasyonla idrar kültürü alırım. İdrar kültüründe üreme olursa antibiyograma uygun bir intravenöz antibiyotik başlarım. İzleminde proflaktik antibiyotik ve öncelikle VCUG planlarım. Gelecek izleminde DMSA'da planlarım.",
      "Lomber ponksiyon yaparım. BOS sıvısı normalse sonda ile idrar kültürü alırım. Kültürleri aldıktan sonra seftriakson başlarım.",
      "Torba ile idrar kültürü alırım ve sefiksim tedavisi başlarım. İzleminde proflaksiye almam ama DMSA çekerim. DMSA'da sorun varsa proflaksi ve VCUG planlarım."
    ],
    "correctAnswer": "Sonda ile idrar kültürü alırım ve seftriakson başlarım. İzleminde proflaktik antibiyotik ve öncelikle VCUG planlarım. Gelecek izleminde DMSA'da planlarım."
  },
  {
    "qNumber": "20",
    "question": "15 yaşında erkek hasta boynunda 4X5 cm kitle şikayeti ile başvurdu. Akciğer grafisinde ön mediasteni dolduran kitle görüldü. Bu hasta için hangisi önerilmelidir?",
    "options": [
      "Hasta oturur pozisyonda monitorize edilmelidir.",
      "Solunum sıkıntısı varsa enfeksiyona bağlı olabilir antibiyotik başlanıp takip edilmelidir",
      "Sedasyon verilip hastanın rahatlaması sağlanmalıdır",
      "Hastanın mediastendeki kitlesinden biyopsi alınmalıdır",
      "Solunum sıkıntısı yoksa düz yatırılıp monitorize edilmelidir."
    ],
    "correctAnswer": "Hasta oturur pozisyonda monitorize edilmelidir."
  },
  {
    "qNumber": "21",
    "question": "Akut odağı olmayan hastaların değerlendirilmesi ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Her hastadan ateş odağı saptamak için idrar örneği alınmalıdır.",
      "Ateşi > 39° C, > 3 ay, beyaz küre >20000 mm3 olan hastaya arka ön akciğer grafisi çekilmelidir.",
      "<1 ay olan her bebek hastaneye yatırılarak tetkik tedavi edilmelidir.",
      "Toksik olan her bebek hastaneye yatırılarak tedavi edilmelidir.",
      "1-3 aylık bebekler risk kriterleri belirlenerek takip tedavi edilmelidir."
    ],
    "correctAnswer": "Her hastadan ateş odağı saptamak için idrar örneği alınmalıdır."
  },
  {
    "qNumber": "22",
    "question": "Aşağıdaki hastalık ve döküntü eşleştirmelerinden hangisi yanlıştır?",
    "options": [
      "Roseola infantum- Forcheimer lekesi",
      "Roseola infantum-Nagayama spot",
      "Kızamık- Koplik lekesi",
      "EBV- Gianotti crosti",
      "Kızıl- Pastia çizgileri"
    ],
    "correctAnswer": "Roseola infantum- Forcheimer lekesi"
  },
  {
    "qNumber": "23",
    "question": "Boğmaca hastalığının ayırıcı tanısında aşağıdaki etkenlerin neden olduğu enfeksiyon hastalıklarından hangisi yer almaz?",
    "options": [
      "Streptococcus pneumonia",
      "Respiratuar sinsityal virüs",
      "Parainfluenza virusları",
      "Klamidya pneumonia",
      "Mycoplasma pneumonia"
    ],
    "correctAnswer": "Streptococcus pneumonia"
  },
  {
    "qNumber": "24",
    "question": "Aşağıdakilerden hangisi TDT'inin yanlış negatif sonuçlanmasına neden olmaz?",
    "options": [
      "Akut bakteriyel menenjit",
      "Kızamık aşısı",
      "Bruselloz",
      "Kronik böbrek yetmezliği",
      "Lenfoma"
    ],
    "correctAnswer": "Akut bakteriyel menenjit"
  },
  {
    "qNumber": "25",
    "question": "Meningokok hastalığında temaslı profilaksisinde çocuk hastalara aşağıdaki antibiyotiklerden hangisi önerilir?",
    "options": [
      "Rifampisin",
      "Meropenem",
      "Ciprofloksasin",
      "Trimetoprim sulfametoksazol",
      "Amoksisilin klavulonik asit"
    ],
    "correctAnswer": "Rifampisin"
  },
  {
    "qNumber": "26",
    "question": "Çok su içme ve çok idrara çıkma yakınması ile başvuran sekiz yaşındaki kız hastanın idrar dansitesi 1008 iken susuzluk testi sonrası 1009, vazopressin testi sonrası ise 1020 olarak belirlenmiş. Bu durumda aşağıdakilerden hangisi hastanın bulgularını açıklar?",
    "options": [
      "Beyin tümörü",
      "Vazopressin direnci",
      "Diyabetik nefropati",
      "Uzun süre diüretik kullanımı",
      "Hiperaldosteronizm"
    ],
    "correctAnswer": "Beyin tümörü"
  },
  {
    "qNumber": "27",
    "question": "Periyodik ateş aftöz stomatit farenjit adenit (PFAPA) sendromu ile Ailesel Akdeniz Ateşi (AAA)'nin ortak yanı aşağıdakilerden hangisidir?",
    "options": [
      "Ateş, karın ağrısı",
      "Aft, aseptik menenjit bulguları",
      "Püstüler döküntü, akneiform döküntü, karın ağrısı",
      "Yineleyen ateş ve boyunda deformite",
      "Yineleyen servikal lenfadenomegali ve aft"
    ],
    "correctAnswer": "Ateş, karın ağrısı"
  },
  {
    "qNumber": "28",
    "question": "Aşağıdaki otoinflamatuvar hastalıklarda görülen klinik bulgular sıralanmıştır. Doğruyu işaretleyiniz.",
    "options": [
      "Yineleyen ateş, karın ağrısı, ürtiker benzeri döküntü",
      "Soğukla karşılaşınca ateş, alopesi, tırnaklarda distrofik değişiklikler",
      "Lenfadenopati, aşırı ağırlık kaybı, dişlerde deformite",
      "Hepatosplenomegali, ishal, el parmaklarında sindaktili",
      "Yineleyen karın ağrısı, çilek jölesi şeklinde dışkılama, hipertansiyon"
    ],
    "correctAnswer": "Yineleyen ateş, karın ağrısı, ürtiker benzeri döküntü"
  },
  {
    "qNumber": "29",
    "question": "Atriyal septal defekler (ASD) ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "En sık ostium primum tip ASD görülür",
      "Kalbin sağ boşlukları büyüyebilir",
      "Sternum sol üstte sistolik ejeksiyon üfürümü duyulabilir",
      "Komplet atriyoventriküler septal defekte eşlik eden, ostium primum tip ASD dir",
      "İkinci kalp sesinde sabit çiftleşme duyulabilir"
    ],
    "correctAnswer": "En sık ostium primum tip ASD görülür"
  },
  {
    "qNumber": "30",
    "question": "Ventriküler septal defekler (VSD) ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Devamlı üfürüm duyulur",
      "En sık membranöz septum bölgesinde görülür",
      "Pulmoner arter basıncında artış saptanması, VSD nin kapatılma endikasyonudur",
      "İlerleyici aort yetmezliği görülmesi, VSD nin kapatılma endikasyonudur",
      "Kontrol altına alınamayan konjestif kalp yetmezliğ erken kapatılma endikasyonudur"
    ],
    "correctAnswer": "Devamlı üfürüm duyulur"
  },
  {
    "qNumber": "31",
    "question": "Altı aylık çocuk spell geçirmesi nedeniyle acil polikliniğe getiriliyor. Spell i sonlandırılan hastanın çomak parmağı ve sternum sol üstte sistolik ejeksiyon üfürümü saptanıyor. Akciğer grafisinde tahta pabuç görünümü saptanan hastanın çekilen elektrokardiyografisinde sağ aks deviasyonu ve sağ ventrikül hipertrofisi saptanıyor. Hastadaki en olasılıklı tanı aşağıdakilerden hangisidir?",
    "options": [
      "Fallot tetralojisi",
      "Triküspit kapağın Ebstein anomalisi",
      "Turunkus arteriyozus",
      "Total anormal pulmoner venöz dönüş anomalisi",
      "Triküspit kapak atrezisi"
    ],
    "correctAnswer": "Fallot tetralojisi"
  },
  {
    "qNumber": "32",
    "question": "Akut romatizmal ateş ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "En sık aort kapağı tutulur",
      "Orta-yüksek riskli toplumlarda gezici poliartralji majör bulgu olarak alınır",
      "Sydenham korea si en geç ortaya çıkan klinik tir",
      "Ülkemiz, akut romatizmal ateş yönünden orta-yüksek riskli grupta yer alır",
      "Sekel oluşturan tutulum kalp kapak tutulumudur"
    ],
    "correctAnswer": "En sık aort kapağı tutulur"
  },
  {
    "qNumber": "33",
    "question": "Huzursuzluk yakınmasıyla gelen 2 aylık bir bebekte ayırıcı tanıda aşağıdakilerden hangisi düşünülmez?",
    "options": [
      "Diş çıkarma",
      "İdrar yolu enfeksiyonu",
      "Çocuk istismarı",
      "Anaş fissür",
      "İnek sütü protein alerjisi"
    ],
    "correctAnswer": "Diş çıkarma"
  },
  {
    "qNumber": "34",
    "question": "3 gündür günde 6 kez bol sulu, mukussuz, kan içermeyen ishal yakınmasıyla gelen 4 yaşında hastanın kusma yakınması nedeniyle beslenmesinin iyi olmadığı öğrenildi, hastanın tedavisiyle ilgili hangisi doğru değildir?",
    "options": [
      "Kusma yakınması olan hastaya antiemetik (ondansetron) kesinlikle verilmemelidir",
      "Hafif ya da orta dehidratasyonu varsa öncekli tedavi oral rehidratasyon Sıvısı olmalıdır",
      "Hastanın idrar çıkışının 1.5 ml/kg/ saat olması normal kabul edilir",
      "Hastanın belirgin taşikardisi, idrar çıkımında azalma ve hipotansiyonu varsa, 20 ml/kg Serum Fizyolojik iv hızlı verilmelidir",
      "Hastanın gaita tetkiklerinin yapılması gerekli değildir"
    ],
    "correctAnswer": "Kusma yakınması olan hastaya antiemetik (ondansetron) kesinlikle verilmemelidir"
  },
  {
    "qNumber": "35",
    "question": "1.5 yaşında bir çocuk hastanın gözleri spontan açık değil ancak seslenince uyandırılabiliyor, spontan hareketleri var ve anne, baba, git gibi kelimeler söyleyebiliyor. Hastanın Pediatrik Glasgow Koma Skoru kaçtır?",
    "options": [
      "14",
      "2",
      "13",
      "8",
      "15"
    ],
    "correctAnswer": "14"
  },
  {
    "qNumber": "36",
    "question": "İlaç temininde problemin olmadığı sağlık merkezlerinde neonatal konvülsiyonun Acil - İdame tedavisinde ilk sırada önerilen antikonvülsif ilaç / ilaçlar hangileridir?",
    "options": [
      "Fenobarbital - Fenobarbital",
      "Fenobarbital - Fenitoin",
      "Levetirasetam - Fenitoin",
      "Diazepam - Fenobarbital",
      "Diazepam - Levetirasetam"
    ],
    "correctAnswer": "Fenobarbital - Fenobarbital"
  },
  {
    "qNumber": "37",
    "question": "Aşağıda verilenlerden hangisi yenidoğanın doğum odası canlandırması sonrasında gelişmesi muhtemel problemlerden değildir?",
    "options": [
      "Metabolik alkaloz",
      "Hipoglisemi",
      "Nekrotizan enterokolit",
      "Pnömotoraks",
      "Miyokard iskemisi"
    ],
    "correctAnswer": "Metabolik alkaloz"
  },
  {
    "qNumber": "38",
    "question": "Kalp yetmezliği nedeni ile 2 haftadır koroner yoğunbakım servisinde yatırılıp tedavi edilen ve yatışından 10 gün sonra sepsis tanısı konulan bir gebeden 30 haftalık gebeliği takiben 1280 g ağırlığında C/S ile doğurtulan bir bebek yenidoğan yoğunbakım ünitesine yatırıldı. Doğumdan kısa süre sonra solunum sıkıntısı başlayan hastanın CRP değeri 12 mg/L ve kan gazlarında pH 7.18, PCO2 74 mmHg, PO2 50 mmHg, sPO2 72 mmHg ölçüldü. Akciğer grafisinde bilateral simetrik dağılımlı ince retikülogranüler infiltrasyonlar görülen hastada en muhtemel tanı ve tedavi girişimi için aşağıda verilenlerden doğru olanı işaretleyiniz. (RDS: Respiratuar distres sendromu, YAH: Yaş akciğer hastalığı)",
    "options": [
      "RDS ve Pnömoni düşünürüm, Surfaktan, Meropenem + Vankomisin + Amikasin veririm",
      "RDS ve Pnömoni düşünürüm, Surfaktan, Ampisilin + Gentamisin veririm",
      "RDS ve YAH düşünürüm, Surfaktan, Salbutamol, Ampisilin + Sefotaksim veririm",
      "YAH ve Pnömoni düşünürüm, Furosemid, Ampisilin + Sefotaksim veririm",
      "RDS ve Pnömoni düşünürüm, Surfaktan, Ampisilin + Sefotaksim + Gentamisin veririm"
    ],
    "correctAnswer": "RDS ve Pnömoni düşünürüm, Surfaktan, Meropenem + Vankomisin + Amikasin veririm"
  },
  {
    "qNumber": "39",
    "question": "Yenidoğanın fizik muayenesi ve temel kavramlar için aşağıda verilenlerden hangisi doğrudur?",
    "options": [
      "Sağlıklı bebekler genelde doğum sonrası ilk 30-45 dakikada uyanıktır, sonra uykuya dalarlar",
      "Gebeliğin 34-37 hafta arasında doğan bebekler erken term olarak adlandırılır",
      "İlk 3 ayda göz yaşları akmayan bebeklerde nazolakrimal kanal obstruksiyonu düşünülmelidir",
      "Bebekler ilk 48 saat içinde idrar yapmayabilir, daha uzun süre idrar yapmayan bebekler incelenmelidir",
      "Sarılığın daha kolay fark edilebilmesi için sarı ışıklı lambalarla aydınlatılmış ortamda muayene yapılmalıdır"
    ],
    "correctAnswer": "Sağlıklı bebekler genelde doğum sonrası ilk 30-45 dakikada uyanıktır, sonra uykuya dalarlar"
  },
  {
    "qNumber": "40",
    "question": "Yenidoğan bebeğin muayenesi ve tanımı için aşağıda verilen bilgilerden hangisi doğrudur?",
    "options": [
      "Kulak anomalileri ile böbrek anomalileri arasında gelişimsel bir ilişki vardır",
      "1100 gram ağırlığındaki bebek aşırı düşük doğum ağırlıklı olarak tanımlanır",
      "Moniliazis fizyolojik bir lezyon olup birkaç günde kendiliğinden düzelir",
      "Moro refleksinin 3. ayda var olması patolojik bir durumdur",
      "Göbek kordonu geç düşen bir bebekte Faktöz XIII eksikliği araştırılmalıdır"
    ],
    "correctAnswer": "Kulak anomalileri ile böbrek anomalileri arasında gelişimsel bir ilişki vardır"
  },
  {
    "qNumber": "41",
    "question": "Yenidoğan sarılığı ile ilgili aşağıdaki ifadelerden hangileri yanlıştır?\nI- Bir gram hemoglobin yıkımından 36 mg bilirubin oluşur.\nII- Yenidoğanlarda yüksek konsantrasyonda Beta glukronidaz aktivitesi mevcuttur.\nIII- Beta glukronidaz aktivitesi asidik ortamda daha fazladır.\nIV- Fototerapi, en sık indirek bilrubini geometrik izomerizasyonla suda eriyebilen forma dönüştürerek etki gösterir.\nV- Metaloporfirinler heme oksijenazı inhibe ederek etki gösterirler.",
    "options": [
      "I, III",
      "II, IV",
      "I,III, IV",
      "II,V",
      "III,V"
    ],
    "correctAnswer": "I, III"
  },
  {
    "qNumber": "42",
    "question": "'Kardiyojenik Şok\" kliniği ve tedavisi için belirtilenlerden hangisi yanlıştır?",
    "options": [
      "Hastanın hipotansiyonu olsa bile Serum Fizyolojik yükleme tedavisi verilmemelidir",
      "Kardiyojenik şokta akciğerde raller duyulabilir",
      "Tedavide Dobutamin tercih edilir",
      "Sepsis kardiyojenik şok sebeplerindendir",
      "İntoksikasyonlar kardiyojenik şoka neden olabilir"
    ],
    "correctAnswer": "Hastanın hipotansiyonu olsa bile Serum Fizyolojik yükleme tedavisi verilmemelidir"
  },
  {
    "qNumber": "43",
    "question": "T.C Sağlık Bakanlığı Ulusal Çocukluk Dönemi Aşılama takvimine göre aşağıdaki bilgilerden hangisi yanlıştır?",
    "options": [
      "Kızamık-Kızamıkçık-Kabakulalak aşısı (KKK); 12. ayda tek doz yapılır.",
      "Hepatit A aşısında uygulama zamanı: 1. doz, 18. ayın sonunda 2. doz, 24. ayın sonunda yapılır.",
      "Ölü (inaktif) poliovirüs aşısı (İPA); 2,4,6. ay ve 18.ay da yapılır. Canlı poliovirüs aşısı (OPA), oral yolla IPV'nın 2 dozu tamamlandıktan sonra 6. ve 18. aylarda 2 doz olarak verilir.",
      "Suçiçeği (varisella) aşısı; 12. ayda tek doz yapılır.",
      "Konjuge pnömokok aşısı (KPA); 2,4,12. aylarda uygulanır"
    ],
    "correctAnswer": "Kızamık-Kızamıkçık-Kabakulalak aşısı (KKK); 12. ayda tek doz yapılır."
  },
  {
    "qNumber": "44",
    "question": "Çocukluk dönemi aşıları için aşağıdaki bilgilerden hangisi yanlıştır?",
    "options": [
      "Hepatit B aşısı; günümüzde rekombinant DNA tekniği ile üretilir, üç doz aşılamadan sonra koruma %85 'dir. Aşılamadan sonra her hastaya antikor düzeyi bakılmalıdır.",
      "BCG aşısı doğumdan itibaren yapılabilir, ancak uygulama kolaylığı, daha az komplikasyon olması ve immünitenin daha kuvvetli gelişmesi için 2 ayı doldurduğunda uygulanmalıdır.",
      "Rota Virus aşısı için; 1. doz en erken yaş 6 hafta, en geç de 14 hafta+ 6 gün de uygulanabilir. Serisinin son dozu en geç yaş 8 aylıkken yapılabilir.",
      "Suçiçeği (varisella) aşısı canlı aşı olup %80-90 koruyucudur. Aşı sonrası hafif seyirli veziküler düküntüler çıkabilir.",
      "Hepatit A aşısında koruyuculuk ilk dozdan sonra %94-100, 2. dozdan sonra %100'dür. Altı yaş altı çocuklara aşılama öncesi serolojik test önerilmemektedir."
    ],
    "correctAnswer": "Hepatit B aşısı; günümüzde rekombinant DNA tekniği ile üretilir, üç doz aşılamadan sonra koruma %85 'dir. Aşılamadan sonra her hastaya antikor düzeyi bakılmalıdır."
  },
  {
    "qNumber": "45",
    "question": "Herediter trozinemi tip 1 için aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Enerji eksikliği yapan metabolik hastalıklarındandır.",
      "Serum ve idrarda süksinil asetoasetat ve süksinil aseton artışı tanısaldır.",
      "Akut (neonatal) formda (ilk 6 ay) gelişme geriliği, irritabilite, kusma, diyare, sarılık, Hipoglisemi, karaciğer yetmezliği ve böbrek tubulus tutulumu görülür.",
      "KC, böbrekler ve SSS etkilenir.",
      "Laboratuvarda, serum bilirubinleri, KCFT ve AFP yükselir."
    ],
    "correctAnswer": "Enerji eksikliği yapan metabolik hastalıklarındandır."
  },
  {
    "qNumber": "46",
    "question": "Renal Fankoni Yapan Metabolik Hastalıklardan değildir?",
    "options": [
      "Hurler Sendromu",
      "Fankoni-Bickel Sendromu",
      "Solunum zincir bozuklukları (Kompleks IV veya mtDNA delesyonları)",
      "Sistinozis",
      "Lowe Sendromu"
    ],
    "correctAnswer": "Hurler Sendromu"
  },
  {
    "qNumber": "47",
    "question": "Aşağıda jüvenil idyopatik artrit ile ilgili klinik ve laboratuvar bulgular verilmiştir. Doğruyu işaretleyiniz.",
    "options": [
      "Antinükleer antikor pozitifliği oligoartiküler formda en yüksek oranda görülür.",
      "Poliartiküler formda romatoid faktör negatif olan grubun olumsuz prognozu vardır.",
      "Sistemik formda en az yedi-on gün süren ateş söz konusudur.",
      "Psöriyatik artritte her zaman önce döküntü, daha sonra eklem bulguları ortaya çıkar.",
      "Entezit ilişkili artritte HLA-B7 pozitiftir."
    ],
    "correctAnswer": "Antinükleer antikor pozitifliği oligoartiküler formda en yüksek oranda görülür."
  },
  {
    "qNumber": "48",
    "question": "İmmünglobülin A vasküliti ve Kawasaki Hastalığı'nın ortak klinik bulgusu aşağıdakilerden hangisidir?",
    "options": [
      "El ve ayaklarda ödem",
      "BCG skarında kızarıklık",
      "Aseptik menenjit bulguları",
      "Ağır trombosiztoza bağlı emboli gelişmesi",
      "Kreatinin artışına bağlı ciltte yaygın kaşıntı"
    ],
    "correctAnswer": "El ve ayaklarda ödem"
  },
  {
    "qNumber": "49",
    "question": "Anjiotensin dönüştürücü enzim inhibitörünün etkileri/özellikleri aşağıda verilmiştir. Doğruyu işaretleyiniz.\nI. Afferent arteriyolde vazokonstrüksiyona neden olup intraglomerüler basıncı düşürür.\nII. İntraglomerüler basıncı düşürmesi nedeniyle antihipertansif etkisinden bağımsız olarak renoprotektif etki sağlar.\nIII. Antiproteinürik etkilidir.\nIV. Su ve tuz tutucu etkisiyle ödeme neden olur.",
    "options": [
      "Yalnız II ve III doğru",
      "I, II, III ve IV doğru",
      "Yalnız III ve IV doğru",
      "Yalnız I ve III doğru",
      "Yalnız I ve II doğru"
    ],
    "correctAnswer": "Yalnız II ve III doğru"
  },
  {
    "qNumber": "50",
    "question": "Aşağıda eklem tutulumunun eşlik ettiği hastalıklar ile bu hastalıkların ek klinik bulguları eşleştirilmiştir. Doğruyu işaretleyiniz.",
    "options": [
      "Ailesel Akdeniz Ateşi-Yineleyen baş ağrısı",
      "Brusella enfeksiyonu-Alopesi",
      "Sistemik lupus eritematozus-Kalsinozis kutis",
      "Behçet Hastalığı-Skar bırakan oral aft",
      "Jüvenil idyopatik artrit-Kanlı dışkılama"
    ],
    "correctAnswer": "Ailesel Akdeniz Ateşi-Yineleyen baş ağrısı"
  },
  {
    "qNumber": "51",
    "question": "Aşağıda döküntü ve görüldüğü romatizmal hastalıklar eşleştirilmiştir. Doğruyu İşaretleyiniz.",
    "options": [
      "Periorbital ödem-TNF-reseptör ilişkili periyodik sendrom (TRAPS)",
      "Erizipel benzeri döküntü-Mevalonat kinaz eksikliği (MKE)",
      "Heliotrop döküntü-Sistemik skleroderma",
      "Psöriatik döküntü-Behçet Hastalığı",
      "Gangren-İmmünglobülin A vasküliti (İgAV)"
    ],
    "correctAnswer": "Periorbital ödem-TNF-reseptör ilişkili periyodik sendrom (TRAPS)"
  },
  {
    "qNumber": "52",
    "question": "Hipertansiyon gelişme riski olan hastalıklar/durumlar aşağıda verilmiştir. Doğruyu işaretleyiniz.\nI. Prematürite\nII. Diyabet mellit\nIII. Obezite\nIV. Bronkopulmoner displazi",
    "options": [
      "I, II, III ve IV doğru",
      "Yalnız I, II ve III doğru",
      "Yalnız I ve IV doğru",
      "Yalnız I ve II doğru",
      "Yalnız II, III ve IV doğru"
    ],
    "correctAnswer": "I, II, III ve IV doğru"
  },
  {
    "qNumber": "53",
    "question": "Kronik ishal ile ilgili aşağıdaki eşleştirmelerden hangisi yanlıştır?",
    "options": [
      "Pis kokulu, patlayıcı dışkılama- sekretuar ishal",
      "Fekal elastaz- pankreas yetmezliği",
      "Perianal hastalık- inflamatuar bağırsak hastalığı",
      "Yoğun pişik- osmotik ishal",
      "Dışkıda alfa 1 antitripsin- protein kaybettiren ishaller"
    ],
    "correctAnswer": "Pis kokulu, patlayıcı dışkılama- sekretuar ishal"
  },
  {
    "qNumber": "54",
    "question": "Aşağıdakilerden hangisi kronik karaciğer hastalıklarında görülen bulgulardan biri değildir?",
    "options": [
      "Cullen belirtisi",
      "Caput medusa",
      "Palmar eritem",
      "Spider nevi",
      "Ksantom"
    ],
    "correctAnswer": "Cullen belirtisi"
  },
  {
    "qNumber": "55",
    "question": "Akut gastroenterit tedavisinde aşağıdakilerden hangisi kanıtlanmış bir probiyotik etkeni değildir?",
    "options": [
      "B. Longus",
      "LGG (L. Rhamnosus)",
      "S. Boulardii",
      "L. Reuteri",
      "L. Rhamnosus +L. Reuteri"
    ],
    "correctAnswer": "B. Longus"
  },
  {
    "qNumber": "56",
    "question": "Üç yaşında kız hasta, çok su içme ve çok idrara çıkma yakınması ile getiriliyor. Ailede polihidramnioz ve kardeş ölüm öyküsü var. Serum potasyum düzeyi 2,4 mmol/L ve serum klor düzeyi 78 mmol/L olan hastanın venöz kan gazında pH 7,58, bikarbonat 34 mmol/L ve parsiel karbondioksit: 55 mmHg'dır. Bu hastanın klinik ve laboratuvar bulguları aşağıdaki hastalıklardan hangisine uymaktadır?",
    "options": [
      "Bartter Sendromu",
      "Gitelman Sendromu",
      "Fanconi Sendromu",
      "Hipokalemik hiperkalsiüri",
      "Hipokloremik hiperkalsiüri"
    ],
    "correctAnswer": "Bartter Sendromu"
  },
  {
    "qNumber": "57",
    "question": "Aşağıdakilerden hangisi nutrisyonel riketsin (raşitizm) 2. evre biyokimyasal bulgularından birisidir?",
    "options": [
      "Hipofosfatemi",
      "hipokalsemi",
      "hipofosfatazya",
      "Hipomagnezemi",
      "Hipoparatiroidi"
    ],
    "correctAnswer": "Hipofosfatemi"
  },
  {
    "qNumber": "58",
    "question": "Aşağıdakilerden hangisi akut ürtiker için yaygın bir tetikleyici değildir?",
    "options": [
      "Hipotiroidi",
      "Besin alerjisi",
      "İlaç alerjisi",
      "Enfeksiyonlar",
      "Fiziksel egzersiz"
    ],
    "correctAnswer": "Hipotiroidi"
  },
  {
    "qNumber": "59",
    "question": "Anafilaksi sırasında görülen patofizyolojik mekanizmalardan biri aşağıdakilerden hangisidir?",
    "options": [
      "Yoğun histamin salınımı",
      "Prostaglandin inhibisyonu",
      "Trombosit agregasyonunun artışı",
      "Şiddetli kronik inflamatuar yanıt",
      "Adrenalin salınımının azalması"
    ],
    "correctAnswer": "Yoğun histamin salınımı"
  },
  {
    "qNumber": "60",
    "question": "Alerjik rinitin tanısında aşağıdaki testlerden hangisi sıklıkla kullanılır?",
    "options": [
      "Deri prick testi",
      "Nazal biyopsi",
      "Total IgG düzeyi ölçümü",
      "Burun içi endoskopik inceleme (rinoskopi)",
      "Waters grafisi"
    ],
    "correctAnswer": "Deri prick testi"
  },
  {
    "qNumber": "61",
    "question": "Astımda hava yollarındaki reversibiliteyi (geri dönüşüm) değerlendirmek için kullanılan bronkodilatör ilaç nedir?",
    "options": [
      "Salbutamol",
      "İpratropium bromür",
      "Flutikazon",
      "Montelukast",
      "Teofilin"
    ],
    "correctAnswer": "Salbutamol"
  },
  {
    "qNumber": "62",
    "question": "Aşağıdaki özelliklerden hangisi astımın tipik bir semptomu değildir?",
    "options": [
      "Sabahları daha kötüleşen şiddetli balgam çıkarma",
      "Hışıltılı solunum",
      "Dispne",
      "Göğüste sıkışma hissi",
      "Gece artan öksürük"
    ],
    "correctAnswer": "Sabahları daha kötüleşen şiddetli balgam çıkarma"
  },
  {
    "qNumber": "63",
    "question": "Atopik dermatit için tipik olarak aşağıdaki lezyonlardan hangisi gözlemlenir?",
    "options": [
      "Likenifikasyon",
      "Ülseratif lezyonlar",
      "Peteşiler",
      "Nödüler lezyonlar",
      "Maküler döküntüler"
    ],
    "correctAnswer": "Likenifikasyon"
  },
  {
    "qNumber": "64",
    "question": "Aşağıdaki bulgulardan hangisi immun yetmezlik düşündürmez?",
    "options": [
      "Kreşe giden 5 yaşında erkek çocukta yılda 8 defa olan ÜSYE",
      "Tedaviye yanıtsız atipik yerleşimli egzema",
      "Yılda 3-4 kez tekrarlayan pnömoni ve otit atakları",
      "Anne baba arasında akrabalık olması, kardeş ölümü varlığı",
      "Büyüme gelişme geriliği"
    ],
    "correctAnswer": "Kreşe giden 5 yaşında erkek çocukta yılda 8 defa olan ÜSYE"
  },
  {
    "qNumber": "65",
    "question": "Boğaz ağrısı, kusma ve ateş yakınmalarıyla getirilen 13 aylık bir çocuğun muayenesinde tonsillit dışında patoloji saptanmıyor, soy geçmişinde annesinde hiperkalsemi tanımlanan çocuğun biyokimyasal incelemesinde serum total kalsiyum düzeyi 11.9 mg/dl, ALP 245 U/L, fosfat 4.8 mg/dl, Mg 2.2 mg/dl, PTH 55 pg/ml saptanıyor, idrar kalsiyum/kreatinin oranı <0.1 olan bu bebek için tanınız aşağıdakilerden hangisidir?",
    "options": [
      "Ailesel hipokalsiürik hiperkalsemi",
      "D vitamini intoksikasyonu",
      "Williams sendromu",
      "Primer hiperparatiroidi",
      "Subkutan yağ nekrozu"
    ],
    "correctAnswer": "Ailesel hipokalsiürik hiperkalsemi"
  },
  {
    "qNumber": "66",
    "question": "Bulantı, kusma ve karın ağrısı yakınması ile getirilen 3.5 yaşındaki çocuğun muayenesinde orta derecede dehidratasyon, laboratuvarında serum glukoz 402 mg/dl, Na 130 mEq/l potasyum 5.0, HbA1c %12.5, kan gazında pH 7.12, HCO3 7 mmol/l saptanıyor. Bu hasta için aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Sıvı tedavisi 3750 ml/m2/48 saatlik infüzyon şeklinde başlanır",
      "Hasta ağır diyabetik ketoasidoz tablosundadır",
      "Hiponatremiye yönelik sodyum defisit tedavisi verilir",
      "Mayisine potasyum eklenmez, 4 saat sonra potasyum kontrolü yapılır",
      "Kristalize insülin 6 saatte bir s.c. 0.5 Ü/kg/doz başlanır"
    ],
    "correctAnswer": "Sıvı tedavisi 3750 ml/m2/48 saatlik infüzyon şeklinde başlanır"
  },
  {
    "qNumber": "67",
    "question": "Yüksek ateş yakınması ile polikliniğe getirilen 7 yaşındaki bir erkek çocuğun fizik muayenesinde; genel durum iyi, ateş 38 °C, kan basıncı normal, beden kitle indeksinin persentili 92, bilateral tonsiller hiperemik, bilateral testis volümü 6ml, pubik ve aksiller kıllanma yok, diğer sistemlerde patolojik bulgu saptanmıyor. Bu çocuk için aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Kemik yaşı tayini yapılmalıdır",
      "Ateşi olan bir çocuğun testis volümü ölçülmemelidir",
      "Oral glukoz tolerans testi yapılmalıdır",
      "ACTH uyarı testi yapılmalıdır",
      "Tonsillektomi ve sünnet edilmelidir"
    ],
    "correctAnswer": "Kemik yaşı tayini yapılmalıdır"
  },
  {
    "qNumber": "68",
    "question": "Aşağıdaki hastalıklardan hangisi gecikmiş ergenliğe neden olmaz?",
    "options": [
      "McCune Albright sendromu",
      "Kallman sendromu",
      "Turner sendromu",
      "Çölyak hastalığı",
      "Anoreksi nervoza"
    ],
    "correctAnswer": "McCune Albright sendromu"
  },
  {
    "qNumber": "69",
    "question": "Hipokalsemiye neden olan aşağıdaki hastalıklardan hangisinde hipofosfatemi eşlik eden bir bulgu olabilir?",
    "options": [
      "Malnütrisyon",
      "Hipoparatiroidi",
      "Kronik böbrek yetmezliği",
      "Psödohipoparatiroidi",
      "Rabdomiyoliz"
    ],
    "correctAnswer": "Malnütrisyon"
  },
  {
    "qNumber": "70",
    "question": "Fentanil türevi içeren transdermal terapötik patch (yama) vücuduna yapışık halde bulunan 15 aylık bir çocuk bilinci kapalı, pupilleri miyotik (pint point pupil) ve hipopneik-apneik solunum paternine sahip olarak çocuk acil servisine getiriliyor. Zehirlenme düşünülen bu hastada aşağıdaki tedavilerden hangisi uygun olmaz?",
    "options": [
      "Ciddi bir zehirlenme olması nedeniyle vakit geçirmeden mide lavajı uygulanması ve aktif kömür verilmesi",
      "Naloksan uygulanması",
      "Mekanik ventilatör desteği",
      "Hastanın vital bulgularına aralıklı bakılması",
      "Hipotansiyonu olursa kristaloid sıvı verilmesi"
    ],
    "correctAnswer": "Ciddi bir zehirlenme olması nedeniyle vakit geçirmeden mide lavajı uygulanması ve aktif kömür verilmesi"
  },
  {
    "qNumber": "71",
    "question": "Aşağıdakilerden hangisi çocuğa yönelik kötü muamele ile ilişkili toplumsal risk faktörlerinden biri değildir?",
    "options": [
      "Sosyal izole aile yapısı",
      "Aile politikaları",
      "Kültürel kodlar",
      "Savaş-terör ortamı",
      "Zayıf eğitim sistemi"
    ],
    "correctAnswer": "Sosyal izole aile yapısı"
  },
  {
    "qNumber": "72",
    "question": "aşağıdakilerden hangisi vit-B12 eksikliği için yanlıştır",
    "options": [
      "Vit-B12 nin %80'ni sitoplazmada transkobalamin -II tarafından taşınır",
      "Vit-B12 nin hücre sitoplazmasındaki aktif formu metil kobalamindir",
      "Aç karnına verilen oral siyanokobalaminin %1-5'i mideden pasif difüzyonla emilir",
      "Hipotoni ile gelen süt çocuklarında vit-B12 eksikliği araştırılmalıdır",
      "Yenidoğan ağır vitamin B12 eksikliğinde kan gazlarına bakılmalıdır"
    ],
    "correctAnswer": "Vit-B12 nin %80'ni sitoplazmada transkobalamin -II tarafından taşınır"
  },
  {
    "qNumber": "73",
    "question": "15 yaşında kız hasta 1 aydır halsizlik ve solukluk şikayetleri ile müracaat ediyor. Hastanın sorgulanmasında adet düzenlerinde bozukluk olmadığı, beslenmesinin düzenli olduğu ve haftada 4-5 gün et tükettiği, ailevi bir hastalığının olmadığı öğreniliyor. Hastanın fizik muayenesi solukluk dışında normal tespit ediliyor. Hb:7 g/dl, MCV:65 fl, RDW:%19, trombosit:450.000/mm3, lökosit:7.500/mm3 tespit ediliyor. Bu Mevcut bulgular ile hastada aşağıdaki tetkiklerden hangisi kesin tanıyıkoydurur.",
    "options": [
      "mide endoskopisi",
      "gaitada parazit ve gizli kan",
      "serum ferritin seviyesi",
      "Batın ultrasonografisi",
      "PT ve aPTT"
    ],
    "correctAnswer": "mide endoskopisi"
  },
  {
    "qNumber": "74",
    "question": "Tonsillektomi operasyonuna alınacak 12 yaşında bir erkek bir hastada aPTT: 50 sn, PT:13 sn, INR:1.1 tespit ediliyor. Ailede ve hastada hiç bir kanama öyküsü yok. hasta daha önce sünnet olmuş, onda da uzamış kanaması olmamış. Hastada en muhtemel tanınız hangisidir.",
    "options": [
      "FXII eksikliği",
      "Ağır FVIII eksikliği",
      "Ağır FXI eksikliği",
      "Karaciğer yetmezliği",
      "K vitamini eksikliği"
    ],
    "correctAnswer": "FXII eksikliği"
  },
  {
    "qNumber": "75",
    "question": "Aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "von Wille brand (vWB) faktör makrofajlardan salınan prokoagulan bir proteindir.",
      "vWB faktör, trombosit gp Ib ye bağlanarak trombositlerin hasara uğramış damar endoteline adezyonuna neden olur",
      "vWB hastalarının %60 ında kanama zamanı normaldir",
      "Hemofili A'da en sık kanama şekli eklem ve kas içi kanamadır",
      "Hemofili B de aPTT uzamıştır"
    ],
    "correctAnswer": "von Wille brand (vWB) faktör makrofajlardan salınan prokoagulan bir proteindir."
  },
  {
    "qNumber": "76",
    "question": "Aşağıdakilerden hangisi demir eksikliği anemisi (DEA) için yanlıştır?",
    "options": [
      "Eritrosit dağılım genişliği (RDW) normal sınırlardadır",
      "Retikülosit sayısı normal ya da düşüktür",
      "Katılma nöbeti (breath holding spell) olan çocuklarda mutlaka DEA'si araştırılmalıdır",
      "Hastalarda %10 vakada splenomegali tespit edilir",
      "H bA2 seviyesi düşük bulunur"
    ],
    "correctAnswer": "Eritrosit dağılım genişliği (RDW) normal sınırlardadır"
  },
  {
    "qNumber": "77",
    "question": "Aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Aplastik anemilerde hepatosplenomegali önemli bir bulgudur.",
      "İmmün trombositopenik purpurada genellikle hepatosplenomegali görülmez.",
      "Enfeksiyonlar önemli bir hepatosplenomegali nedenidir.",
      "Metabolik hastalıklarda hepatomegali görülebilir.",
      "Hepatosplenomegali malinitelerde beklenen bir bulgudur."
    ],
    "correctAnswer": "Aplastik anemilerde hepatosplenomegali önemli bir bulgudur."
  },
  {
    "qNumber": "78",
    "question": "Aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Mutlak nötrofil sayısının 1500/mm3 altında olması nötropeni olarak kabul edilir.",
      "Mutlak nötrofil sayısının 1000/mm3 altında olması ağır nötropeni olarak kabul edilir.",
      "Fankoni aplastik anemisinde pansitopeni görülmez.",
      "Aplastik anemiler mikrositer anemilerdir.",
      "Nötropenik hastalarda kanamaya eğilim artmıştır."
    ],
    "correctAnswer": "Mutlak nötrofil sayısının 1500/mm3 altında olması nötropeni olarak kabul edilir."
  },
  {
    "qNumber": "79",
    "question": "Aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "LDH yükselmesi malinitelerde iyi prognozu gösterir",
      "NSE nöroblastomlu hastalarda takip amaçlı kullanılabilir.",
      "Nöroblastomda kemik iliği tutulumu görülebilir.",
      "Çocukluk çağının en sık görülen primer renal tümörü Wilms tümörüdür.",
      "Çocukluk çağının en sık görülen solid tümörü beyin tümörleridir."
    ],
    "correctAnswer": "LDH yükselmesi malinitelerde iyi prognozu gösterir"
  },
  {
    "qNumber": "80",
    "question": "......... genel olarak cilt, merkezi sinir sistemi ya da periferik sinirlerde izlenen multipl tümör gelişimi ile karakterizedir. Ciltte sütlü kahve rengindeki .........lekeleri, küçük çocuklarda tek bulgu olabilir. Boş kalan yerler için uygun ifadeler hangileridir?",
    "options": [
      "Nörofibromatozis tip1/Café-au-lait",
      "Tuberosklerozis / hipomelanotik",
      "Sturge Weber sendromu /kutanöz nevus flammeus",
      "Nörofibromatozis tip 1/ Shagreen",
      "Tuberosklerozis /konfeti"
    ],
    "correctAnswer": "Nörofibromatozis tip1/Café-au-lait"
  },
  {
    "qNumber": "81",
    "question": "Aşağıdakilerden hangisi akut flask paraliziye neden olabilecek durumlardan değildir?",
    "options": [
      "Ensefalit",
      "Transvers miyelit",
      "Kompresif miyelopati",
      "Poliomiyelit",
      "Akut flask miyelit"
    ],
    "correctAnswer": "Ensefalit"
  },
  {
    "qNumber": "82",
    "question": "32 haftalık postnatal 15. gününde olan bir bebekte letarji, hipotoni, apne atakları, bradikardi, respiratuar distres, batında distansiyon safralı kusması gelişiyor. Vücüt ISISI 36.1°C, TA: 65/34 mmHg ölçülüyor. Sağ alt kadranda kitle palpe ediliyor. Kan gazında pH 7.1 HCO3 15.6, PCO2: 26 PO2: 67, tam kan sayımında Hb: 12.3 gr/dl, lökosit 5600/mm3, olarak platelet; 56.000/mm3 ölçülüyor. Bu bebekte aşağıdaki ifadelerden hangileri doğrudur?\nI. Bu hastanın batın grafisinde portal sistemde gaz görünümü olabilir.\nII Bu hasta evre IIA NEK tablosundadır\nIII. Bu hasta Evre IIIA NEK tablosundadır\nIV Bu hasta Evre IIB NEK tablosundadır\nV Bu hastanın Batın USG'sinde asit olabilir veya olmayabilir",
    "options": [
      "I, IV, V",
      "II, III, IV",
      "I,II,IV,V",
      "III,IV,V",
      "II,IV.V"
    ],
    "correctAnswer": "I, IV, V"
  },
  {
    "qNumber": "83",
    "question": "Yenidoğan taramaları ile ilgili ifadelerden hangisi doğrudur?",
    "options": [
      "Ter testi sınıra yakın (intermediate) çıkan hastaların yaklaşık yarısında ileriki dönemde kistik fibroz teşhis edilir.",
      "Gestasyonel yaşı 36 haftadan ve doğum ağırlığı 2500 gramdan büyük olan yenidoğanlarda ölçülen 17 OH progesteron 15 ng/ml den küçük ise normal kabul edilir.",
      "Biyotinidaz eksikliği metabolik asidoz, ketonemi ve normal amonyak seviyesi ile karakterizedir.",
      "T4 taramasında, T4 normal sınırlarda ise hastada kesinlikle hipotroidi yoktur.",
      "Düşük doğum ağırlıklı bebeklerde kongenital hipotroidi taraması normal gelmiş ise hasta takipten çıkarılır."
    ],
    "correctAnswer": "Ter testi sınıra yakın (intermediate) çıkan hastaların yaklaşık yarısında ileriki dönemde kistik fibroz teşhis edilir."
  },
  {
    "qNumber": "84",
    "question": "İntrauterin büyüme kısıtlılığı olan bebeklerde, hipogliseminin patogenezinde hangisi yer almaz?",
    "options": [
      "Azalmış insülin seviyesi",
      "Azalmış kortizol seviyesi",
      "Glikojen depolarının yetersiz olması",
      "Yağ depolarının yetersiz olması",
      "Glukagona yanıtsızlık"
    ],
    "correctAnswer": "Azalmış insülin seviyesi"
  },
  {
    "qNumber": "85",
    "question": "Diyabetik anne bebekleri (DAB) ile ilgili olarak aşağıda verilen bilgilerden hangisi yanlıştır?",
    "options": [
      "DAB'lerinde surfaktanın fosfatidil inositol komponentinin eksik olmasına sekonder respiratuvar distres sendromu gelişebilir.",
      "DAB'lerinde en sık görülen siyanotik konjenital kalp hastalığı büyük arter transpozisyonudur.",
      "DAB'lerinde nöral tüp defekti görülme olasılığı artmıştır.",
      "DAB'lerinde sol mikrokolon görülme riski artmıştır.",
      "DAB'leri makrozomik ve iri bebek olarak doğabilir."
    ],
    "correctAnswer": "DAB'lerinde surfaktanın fosfatidil inositol komponentinin eksik olmasına sekonder respiratuvar distres sendromu gelişebilir."
  },
  {
    "qNumber": "86",
    "question": "Aşağıdaki boy kısalığı etiyolojilerinden hangisinde kemik yaşı takvim yaşına eşittir?",
    "options": [
      "Ailesel boy kısalığı",
      "Konstitusyonel büyüme ve ergenlik gecikmesi",
      "Konjenital hipotiroidi",
      "Büyüme hormonu eksikliği",
      "Puberte prekoks"
    ],
    "correctAnswer": "Ailesel boy kısalığı"
  },
  {
    "qNumber": "87",
    "question": "Üç aylık erkek hasta gelişme geriliği ve kabızlık şikayetleriyle başvurdu. Fizik muayenede kaba yüz görünümü, guatr ve soğuk cilt mevcuttu. Tanıda aşağıdakilerden hangisini öncelikle düşünürsünüz?",
    "options": [
      "Dishormonogenez",
      "Hipofiz adenomu",
      "Metabolik hastalık",
      "Büyüme hormonu eksikliği",
      "Panhipopituitarizm"
    ],
    "correctAnswer": "Dishormonogenez"
  },
  {
    "qNumber": "88",
    "question": "On yaşında erkek hasta canlı bakış ve çarpıntı şikayetiyle başvurdu. Fizik muayenede ek olarak tremor ve hipertansiyon saptandı, tiroid bezi palpabl idi. Öncelikle hangi ön tanıyı düşünürsünüz?",
    "options": [
      "Graves",
      "Eksojen tiroid hormonu alımı",
      "TSH eksikliği",
      "Tiroid disgenezisi",
      "McCune-Albright sendromu"
    ],
    "correctAnswer": "Graves"
  },
  {
    "qNumber": "89",
    "question": "Çocuklarda cerrahi soruna yönelik öykü alabilme ve muayene ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Karın ağrısı şikayeti ile başvuran çocuk hastanın inguinal bölge, genital bölge ya da anal bölgesinin muayene edilmesine gerek yoktur.",
      "Çocuk hasta mümkün olduğunca çıplak muayene edilmelidir.",
      "Karın muayenesi yapılırken inspeksiyondan sonra palpasyon yapılmadan önce mutlaka barsak sesleri dinlenmelidir.",
      "Yabancı cicim aspirasyonu şüphesi ile başvuran çocuk hastanın akciğer sesleri bilateral olarak dinlenmelidir.",
      "Cerrahi hastadan alınan öykü ayrıntılı alınmalı ve geçirdiği ameliyat, kaza veya mevcut hastalıklar sorgulanmalıdır."
    ],
    "correctAnswer": "Karın ağrısı şikayeti ile başvuran çocuk hastanın inguinal bölge, genital bölge ya da anal bölgesinin muayene edilmesine gerek yoktur."
  },
  {
    "qNumber": "90",
    "question": "Dokuz aylık bir bebek aralıklı ağlama atakları, kanlı mukuslu gaita çıkarma ve konfüze görüntüde kliniğe başvuruyor. Bu hastada en olası tanıya yönelik hangi radyolojik tetkik öncelikli olarak istenmelidir?",
    "options": [
      "USG",
      "CT",
      "MR",
      "Sintigrafi",
      "Lomber ponksiyon"
    ],
    "correctAnswer": "USG"
  },
  {
    "qNumber": "91",
    "question": "Aşağıdakilerden hangisi infantil döneminde görülen alt gastrointestinal kanama nedeni değildir?",
    "options": [
      "Nekrotizan enterokolit",
      "İnvajinasyon",
      "Anal fissür",
      "Polipler",
      "Enfeksiyöz rektal kanama"
    ],
    "correctAnswer": "Nekrotizan enterokolit"
  },
  {
    "qNumber": "92",
    "question": "7 aylık bir bebekte aralıklı olarak artma azalma gösteren \"komminikan hidrosel\" tespit edilmiştir en uygun yaklaşım hangisi olmalıdır?",
    "options": [
      "1 yaşına kadar takip, sonrasında devam ederse cerrahi",
      "İğne ile boşaltma",
      "6 aylığı geçtiği için en kısa süre içinde ameliyat",
      "Yaşına uygun kasık bağı kullanımı",
      "Endoskopik sklerozan madde enjeksiyonu"
    ],
    "correctAnswer": "1 yaşına kadar takip, sonrasında devam ederse cerrahi"
  },
  {
    "qNumber": "93",
    "question": "Çocuklarda Kronik Böbrek Yetmezliği en önemli etyolojik faktörü hangisidir?",
    "options": [
      "Vesikoüreteral reflü",
      "Ureteropelvik obstruksiyonlar",
      "Üreterovesikal obstruksiyonlar",
      "İşeme fonksiyon bozuklukları",
      "Üreter alt ucu taşları"
    ],
    "correctAnswer": "Vesikoüreteral reflü"
  },
  {
    "qNumber": "94",
    "question": "HANGİ BESLENME ŞEKLİ FONKSİYONEL KABIZLIĞIN NEDENLERİNDENDİR?",
    "options": [
      "BEYAZ UNDAN ZENGİN DİYET",
      "BOL SU TÜKETİMİ",
      "LİFLİ GIDALARDAN ZENGİN DİYET",
      "BOL ZEYTİN YAĞI KULLANILMASI",
      "İNCİR, KAYISI, KAVUN, KARPUZ, ERİK GİBİ BOL YAZ MEYVE TÜKETİMİ"
    ],
    "correctAnswer": "BEYAZ UNDAN ZENGİN DİYET"
  },
  {
    "qNumber": "95",
    "question": "Aspirasyonun en acil durumu hangisidir, tedavisi nasıl yapılmalıdır?",
    "options": [
      "Üst hava yolu tıkanıklığı, hemlik manvrası",
      "Trakeal yabancı cisim, hemlik manvrası",
      "Bronşial yabancı cisim, bronkoskopi",
      "Karinal yabancı cisim, bronkoskopi",
      "Hiçbirisi"
    ],
    "correctAnswer": "Üst hava yolu tıkanıklığı, hemlik manvrası"
  },
  {
    "qNumber": "96",
    "question": "Karın ağrısı şikâyeti ile acile gelen 14 yaşındaki kız hastanın öyküsünde; yaklaşık 6 saat önce ani başlayan ve sürekli devam eden şiddetli bir karın ağrısının olduğunu, ağrının özellikle göbek altında ve ağırlıklı olarak sağ tarafta hissettiğini ve ağrının şiddetinde aralıklı artma-azalma görüldüğünü tarif ediyor. Ağrının başlamasından 1 saat sonra bulantı ve 2 kez de safrasız kusması olmuştur. Başka bir şikâyeti olmamış. Hastanın vital bulguları: Ateş: 37,6 C, Nabız: 80 / dk, Tansiyon: 100 / 60 mmHg. Hastanın Fizik Muayene Bulguları: Karın sağ alt kadranda hassasiyet ve defans mevcuttur. Hastanın Laboratuvar Sonuçları: Hemogram: WBC: 11.200, HGB: 13.7, PLT: 320, Na:137, K:4.1, BUN:20, Cr:0.6, Tam idrar tahlili: 1-2 Eritrosit, Lökosit yok. Öncelikli tanınız nedir?",
    "options": [
      "Adneksiyel Torsiyon",
      "Akut Apandisit",
      "İdrar Yolu Enfeksiyonu",
      "Spesifik olmayan karın ağrısı",
      "Üriner Taş Hastalığı"
    ],
    "correctAnswer": "Adneksiyel Torsiyon"
  },
  {
    "qNumber": "97",
    "question": "Aşağıdakilerden hangisi pediatrik akciğer grafisi için yanlıştır?",
    "options": [
      "5 yaşına kadar trakeanın sola doğru deviasyon göstermesi normaldir.",
      "Yenidoğanda kardiyotorasik oranın üst sınırı %65'tir.",
      "Hiler vasküler konturlar erişkindeki gibi belirgin değildir.",
      "Anterior bileşke çizgisi izlenmez.",
      "Timus gölgesi nedeni ile aorta ve ana pulmoner arteri seçmek zordur."
    ],
    "correctAnswer": "5 yaşına kadar trakeanın sola doğru deviasyon göstermesi normaldir."
  },
  {
    "qNumber": "98",
    "question": "Direkt grafide görülen kırık hangisidir?",
    "options": [
      "Yaş ağaç kırığı",
      "Torus kırığı",
      "Spiral kırık",
      "İmpakte kırık",
      "Parçalı kırık"
    ],
    "correctAnswer": "Yaş ağaç kırığı"
  },
  {
    "qNumber": "99",
    "question": "Enkoprezisle ilgili olarak aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Dışkı kaçırma davranışı istemsiz bir şekilde olmalıdır.",
      "Dışkı kaçırma davranışı en az 3 ay boyunca her ay en az 1 kez görülür.",
      "Tanı konulabilmesi için kronolojik yaş en az 4 olmalıdır.",
      "Enkoprezis cinsel istismarın özgün bir göstergesi değildir.",
      "Düşük sosyokültürel düzeyde ve doğu toplumlarında daha sık görülür."
    ],
    "correctAnswer": "Dışkı kaçırma davranışı istemsiz bir şekilde olmalıdır."
  },
  {
    "qNumber": "100",
    "question": "Aşağıda ürtiker/ürtiker benzeri döküntünün görüldüğü hastalıklar sıralanmıştır. Doğruyu işaretleyiniz.\nI. Ailesel soğuk otoinflamatuvar sendrom (FCAS)\nII. Yenidoğan başlangıçlı çoklu sistem hastalığı (NOMID)\nIII. Muckle-Wells Sendromu (MWS)\nIV. Sistemik lupus eritematozus (SLE)",
    "options": [
      "I, II, III ve IV doğru",
      "Yalnız I, II ve III doğru",
      "Yalnız II ve III doğru",
      "Yalnız II ve IV doğru",
      "Yalnız I ve IV doğru"
    ],
    "correctAnswer": "I, II, III ve IV doğru"
  }
];


// --- Test Mantığı ---
// (Bir öncekiyle aynı, değişiklik yok)

let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];

// Testi başlatan fonksiyon
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    questionContainerElement.classList.remove('hide');
    resultsContainerElement.classList.add('hide');
    nextButton.classList.add('hide');
    
    // Soruları ve her sorunun seçeneğini karıştır
    shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
    shuffledQuestions.forEach(q => {
        // Seçenekleri karıştır
        q.options.sort(() => Math.random() - 0.5);
    });
    
    showQuestion(shuffledQuestions[currentQuestionIndex]);
}

// Soruyu ekrana getiren fonksiyon
function showQuestion(question) {
    resetState();
    
    // Soru numarasını, toplam soru sayısını ve soru metnini göster
    questionElement.innerHTML = `<strong>Soru ${currentQuestionIndex + 1} / ${questions.length} (Orijinal No: ${question.qNumber}):</strong><br>${question.question.replace(/\n/g, '<br>')}`;
    
    // Karıştırılmış seçenekler için buton oluştur
    question.options.forEach(optionText => {
        const button = document.createElement('button');
        button.innerText = optionText;
        button.classList.add('btn');
        button.addEventListener('click', () => selectAnswer(button, optionText, question.correctAnswer));
        answerButtonsElement.appendChild(button);
    });
}

// Bir önceki sorunun durumunu sıfırlayan fonksiyon
function resetState() {
    nextButton.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

// Cevap seçildiğinde çalışan fonksiyon
function selectAnswer(selectedButton, selectedAnswer, correctAnswer) {
    // Tüm butonları devre dışı bırak
    Array.from(answerButtonsElement.children).forEach(button => {
        button.disabled = true;
        // Doğru cevabı yeşil yap
        if (button.innerText === correctAnswer) {
            button.classList.add('correct');
        }
    });

    // Seçilen cevap yanlışsa kırmızı yap
    if (selectedAnswer !== correctAnswer) {
        selectedButton.classList.add('incorrect');
    } else {
        // Doğruysa skoru artır
        score++;
    }

    // "Sonraki Soru" butonunu göster
    if (shuffledQuestions.length > currentQuestionIndex + 1) {
        nextButton.innerText = `Sonraki Soru (${currentQuestionIndex + 2} / ${questions.length})`;
        nextButton.classList.remove('hide');
    } else {
        // Test bittiyse sonuçları göster
        showResults();
    }
}

// Sonuçları gösteren fonksiyon
function showResults() {
    questionContainerElement.classList.add('hide');
    resultsContainerElement.classList.remove('hide');
    scoreElement.innerText = `${score} / ${questions.length}`;
}

// "Sonraki Soru" butonuna tıklandığında
nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    showQuestion(shuffledQuestions[currentQuestionIndex]);
});

// "Tekrar Başla" butonuna tıklandığında
restartButton.addEventListener('click', startQuiz);

// Testi Başlat
startQuiz();
