// Script to assemble rich, storytelling audio scripts for all 28 topics
const fs = require('fs');
const path = require('path');

const audioNarrations = {
  metadata: {
    project: "Quran & Science (القرآن والعلم)",
    title: "All Topics Audio Narration Scripts (Storytelling Format)",
    description: "Engaging, conversational, and accessible storytelling scripts for all 28 topics in Quran & Science. Designed for seamless AI voice generation (e.g. ElevenLabs, OpenAI TTS, Google Cloud TTS) or human voiceover.",
    totalTopics: 28,
    narrationStyle: "Engaging, accessible to everyday listeners, documentary-style, respectful, and wonder-filled.",
    recommendedTtsSettings: {
      tone: "Warm, captivating, reflective, and clear",
      pace: "135-150 words per minute with slight pauses on Quranic reflections and scientific revelations",
      languagesSupported: ["Urdu (اردو)", "Roman Urdu", "English"]
    }
  },
  topics: [
    {
      id: "gravity-sky-without-pillars",
      title: {
        en: "Gravity & The Sky Held Without Pillars",
        ur: "کششِ ثقل اور بغیر ستونوں کے آسمان کا قائم رہنا"
      },
      category: "cosmology",
      estimatedDuration: "2 min 40 sec",
      audioHook: "کیا آپ نے کبھی رات کو کھلے آسمان تلے کھڑے ہو کر سوچا ہے کہ اربوں ٹن وزنی سیارے اور ستارے فضا میں کس چیز کے سہارے کھڑے ہیں؟",
      keyAyah: "خَلَقَ السَّمَاوَاتِ بِغَيْرِ عَمَدٍ تَرَوْنَهَا (لقمان: 10)",
      scientificFact: "Gravitational force and General Relativity curvature hold celestial bodies in orbital equilibrium without physical contact.",
      script_ur: `سوچیے ذرا... صدیوں پرانے انسان کے لیے آسمان ایک بہت بڑا معمہ تھا۔ قدیم یونان اور بابل کے لوگ مانتے تھے کہ آسمان ایک ٹھوس چھت ہے جسے دیو قامت ستونوں نے سنبھال رکھا ہے، یا پھر یہ دنیا اونچے پہاڑوں کی نوک پر ٹکی ہوئی ہے۔

لیکن چودہ سو سال پہلے، ریگستان کے بیچوں بیچ قرآن مجید نے ایک ایسا جملہ کہا جس نے عقل کو حیران کر دیا۔ سورۃ لقمان میں فرمایا گیا: "اس نے آسمانوں کو بغیر ایسے ستونوں کے پیدا کیا جنہیں تم دیکھ سکو۔"

غور کیجیے ان الفاظ پر: "بغیر ایسے ستونوں کے جنہیں تم دیکھ سکو۔" یعنی اگر ستون ہیں بھی، تو وہ غائب ہیں، نظر نہیں آتے!

پھر تاریخ بدلتی ہے۔ سترہویں صدی میں آئزک نیوٹن نے کششِ ثقل (Gravity) کا راز کھولا، اور بیسویں صدی میں البرٹ آئن سٹائن نے نظریہ اضافیت میں بتایا کہ خلا بذاتِ خود ایک کپڑے کی طرح مڑی ہوئی ہے، اور کششِ ثقل ہی وہ نادیدہ زنجیر ہے جس نے اربوں کلو میٹر طویل کہکشاؤں کو سنبھال رکھا ہے۔ 

زمین، سورج اور ستارے کسی مادی کھمبے کے بغیر تیر رہے ہیں، لیکن کششِ ثقل کے ان نادیدہ ستونوں کے ذریعے اپنی حدود میں بندھے ہوئے ہیں۔ وہ بات جو سائنس نے ہزاروں سال کی تحقیق اور دوربینوں کے بعد سمجھی، قرآن نے چودہ صدیاں پہلے ایک ہی سطر میں انسان کے سامنے رکھ دی تھی۔`,
      script_roman: `Sochiye zara... sadiyon purane insaan ke liye aasmaan ek bohat bara muamma tha. Qadeem log samajhte the ke aasmaan ek aesi chhat hai jise baray baray sutoonon ne thama hua hai.

Lekin 1400 saal pehle, Quran Majeed ne Surah Luqman mein farmaya: "Us ne aasmaanon ko baghair aese sutoonon ke paida kiya jinhein tum dekh sako."

Ghaur karein... "baghair aese sutoonon ke jinhein tum dekh sako." Yaani agar koi cheez inhein rokay hue hai, toh wo nadeeda hai, nazar nahi aati!

Sadiyon baad, Isaac Newton aur Albert Einstein ne dunya ko bataya ke aasmaan mein koi cement ya pathar ke sutoon nahi, balke Gravity yaani kashish-e-saql aur spacetime ki invisible taaqat hai jis ne arbon ton wazni sitaron ko faza mein thaam rakha hai. Jo haqeeqat science ne modern physics se samjhi, Quran ne 14 sadiyon pehle kitni khoobsurti se wazeh kar di thi.`,
      script_en: `Imagine looking up at the night sky thousands of years ago. Ancient civilizations believed the heavens were a solid dome resting upon giant physical pillars or towering mountaintops.

Yet 1,400 years ago, the Quran revealed a breathtaking statement in Surah Luqman: 'He created the heavens without pillars that you can see.' Notice the profound choice of words: 'pillars that you can see.' It implies that if supports exist, they are completely invisible to the human eye!

Centuries later, Sir Isaac Newton unveiled universal gravitation, and Albert Einstein demonstrated how the fabric of spacetime holds planets and stars in orbital balance. There are no physical columns, yet immense, invisible gravitational fields hold billions of galaxies in place. What modern astrophysics discovered with advanced mathematics, the Quran articulated in a single elegant phrase over fourteen centuries ago.`
    },
    {
      id: "expanding-universe",
      title: {
        en: "The Expanding Universe",
        ur: "کائنات کا مسلسل پھیلاؤ"
      },
      category: "astronomy",
      estimatedDuration: "2 min 45 sec",
      audioHook: "کیا یہ کائنات ہمیشہ سے ایسی ہی تھی، یا یہ ہر لمحہ ایک غبارے کی طرح پھیلتی چلی جا رہی ہے؟",
      keyAyah: "وَالسَّمَاءَ بَنَيْنَاهَا بِأَيْدٍ وَإِنَّا لَمُوسِعُونَ (الذاریات: 47)",
      scientificFact: "Hubble's Law (1929) and Supernova Cosmology (1998) prove space is continuously stretching at an accelerating rate.",
      script_ur: `بیسویں صدی کے آغاز تک دنیا کے بڑے بڑے سائنسدان، یہاں تک کہ خود البرٹ آئن سٹائن بھی یہ مانتے تھے کہ یہ کائنات ہمیشہ سے ساکن ہے، یعنی نہ گھٹتی ہے نہ بڑھتی ہے۔

لیکن 1929 میں ایک امریکی فلکیات دان ایڈون ہبل نے اپنی طاقتور دوربین سے دور دراز کہکشاؤں کو دیکھا۔ اس نے دیکھا کہ کہکشاؤں سے آنے والی روشنی میں ریڈ شفٹ (Redshift) ہو رہا ہے، جس کا سیدھا مطلب یہ تھا کہ تمام کہکشائیں ایک دوسرے سے تیزی سے دور بھاگ رہی ہیں! کائنات خلا کے اندر مسلسل پھیل رہی ہے، جیسے ایک غبارہ پھولتا جاتا ہے۔ 1998 میں سائنسدانوں نے ثابت کیا کہ یہ پھیلاؤ رک نہیں رہا بلکہ تیز تر ہوتا جا رہا ہے۔

اب ذرا چودہ سو سال پیچھے چلیے۔ قرآنِ مجید کی سورۃ الذاریات، آیت 47 میں ارشاد ہوتا ہے:
"اور آسمان کو ہم نے اپنے زورِ دست سے بنایا، اور بے شک ہم اسے وسعت دیتے جا رہے ہیں (لَمُوسِعُونَ)۔"

عربی زبان میں لفظ 'موسعون' اسمِ فاعل ہے، جس کا مطلب ہے مسلسل اور متواتر پھیلاتے رہنا۔ اُس زمانے میں جب کسی انسان کے وہم و گمان میں بھی نہیں تھا کہ یہ وسیع و عریض نیلا آسمان ہر لمحہ پھیل رہا ہے، قرآنِ مجید نے اتنے واضح لفظوں میں کائنات کے پھیلاؤ کا اعلان کر دیا تھا۔ یہ صرف علم نہیں، ایک سچی الہامی حقیقت ہے۔`,
      script_roman: `Beeswein sadi ke aaghaz tak, baray baray science-daan yeh maante the ke kainaat bilkul saakin hai—na phailti hai na simat-ti hai.

Lekin 1929 mein Edwin Hubble ne Mount Wilson ki doorbeen se dekha ke door daraz ki galaxies hum se door bhaag rahi hain. Kainaat aik ghubbare ki tarah musalsal phail rahi hai!

Ab zara 1400 saal pehle Quran Majeed ki Surah Adh-Dhariyat ki aayat 47 padhein: "Aur aasmaan ko hum ne quwwat se banaya, aur beshak hum usay musalsal phaila rahe hain (La-Musi'un)."

Arbi zaban mein 'Musi'un' ka matlab hota hai musalsal phailana aur wasee karte rehna. Jis zamane mein kainaat ke phailne ka tasawwur bhi na-mumkin tha, us zamane mein Quran ne yeh hairat-angez sachi baat bayan farma di thi.`,
      script_en: `Until the early 20th century, mainstream physics assumed the universe was static and eternal. Even Albert Einstein initially added a fudge factor to his equations to keep the cosmos still.

Then, in 1929, astronomer Edwin Hubble discovered that distant galaxies are rushing away from us in every direction. Spacetime itself is stretching outward like an inflating balloon. In 1998, astrophysicists proved that this cosmic expansion is actually accelerating.

Now turn back fourteen hundred years to Surah Adh-Dhariyat, verse 47: 'And the heaven We constructed with strength, and indeed, We are expanding it.' The Arabic word 'La-mūsi'ūn' is an active participle signifying continuous, progressive expansion. Long before telescopes existed, the Quran described the expanding fabric of our universe with astonishing linguistic accuracy.`
    },
    {
      id: "big-bang-smoke-separation",
      title: {
        en: "The Primordial Universe (Big Bang & Separation)",
        ur: "بگ بینگ، ابتدائی دھواں اور آسمان و زمین کی جدائی"
      },
      category: "cosmology",
      estimatedDuration: "2 min 50 sec",
      audioHook: "کائنات کی شروعات کیسے ہوئی؟ کیا زمین اور آسمان کبھی ایک ہی بند نقطے میں قید تھے؟",
      keyAyah: "أَنَّ السَّمَاوَاتِ وَالْأَرْضَ كَانَتَا رَتْقًا فَفَتَقْنَاهُمَا (الأنبیاء: 30) اور ثُمَّ اسْتَوَىٰ إِلَى السَّمَاءِ وَهِيَ دُخَانٌ (فصلت: 11)",
      scientificFact: "Cosmic singularity expansion (Big Bang) followed by opaque, hot ionized gaseous plasma (primordial cosmic smoke).",
      script_ur: `آج کی جدید ترین فلکیات اور کاسمولوجی بتاتی ہے کہ تیرہ ارب سال پہلے یہ ساری کائنات—جس میں اربوں کہکشائیں، سورج اور زمین شامل ہیں—ایک ناقابلِ تصور حد تک چھوٹے، گرم اور انتہائی کثیف نقطے میں بند تھی۔ اسے سائنس 'سنگولیرٹی' کہتی ہے۔

پھر ایک زبردست دھماکہ ہوا جسے ہم بگ بینگ کہتے ہیں، اور یہ بند وجود پھیل گیا۔ ابتدائی مرحلے میں کائنات تاریک تھی اور ہائیڈروجن اور ہیلیم کے گرم گیسی بادلوں پر مشتمل تھی جسے سائنسدان کاسمک ڈسٹ اور پرائمورڈیل گیس کہتے ہیں، جو ہو بہو دھویں کی طرح تھا۔

اب قرآن مجید کھول کر دیکھیے۔ سورۃ الانبیاء، آیت 30 میں فرمایا گیا:
"کیا ان کافروں نے نہیں دیکھا کہ آسمان اور زمین آپس میں جڑے ہوئے تھے (رتقاً)، پھر ہم نے انہیں پھاڑ کر الگ کیا (فتقناہما)؟"
اور سورۃ فصلت، آیت 11 میں کائنات کی اس ابتدائی گیسی کیفیت کو بیان کرتے ہوئے فرمایا:
"پھر اس نے آسمان کا رخ کیا جبکہ وہ محض ایک دھواں تھا (دُخان)۔"

'رتق' عربی میں اس چیز کو کہتے ہیں جو آپس میں سلی ہوئی یا ملی ہوئی ہو، اور 'فتق' کا مطلب ہے اسے چیر کر کھول دینا۔ اور کائنات کی ابتدائی ہاٹ گیس کو 'دھواں' کہنا سائنسی حقیقت کی کیسی لاجواب تصویر کشی ہے۔`,
      script_roman: `Aaj modern science kehti hai ke 13.8 billion saal pehle tamaam sitare, sayyare aur aasmaan aik hi nuqte mein band the. Phir Big Bang hua aur yeh sab alag alag ho gaye. Shuru mein kainaat sirf garam gas aur ghubbar par mushtamil thi.

Ab Quran Majeed ki Surah Al-Anbiya dekhein: "Kya inhon ne nahi dekha ke aasmaan aur zameen aapas mein juday hue the (Ratqan), phir hum ne inhein phaad kar alag kiya (Fataqnahuma)?"
Aur Surah Fussilat mein farmaya: "Phir us ne aasmaan ka rukh kiya jabke wo mehz dhuwan (Dukhan) tha."

'Ratq' yaani aapas mein jura hona, aur 'Fatq' yaani unhein phaad kar kholna. Aur primordial hot plasma ko 'Dukhan' yaani dhuwan kehna... yeh alfaaz Big Bang aur early universe ki aesi sachi tasveer pesh karte hain jo aql ko daang kar deti hai.`,
      script_en: `How did everything begin? Modern cosmology confirms that 13.8 billion years ago, all matter, energy, space, and time were compressed into an infinitely dense, hot point called a gravitational singularity.

Then occurred the Big Bang—the sudden expansion that separated the cosmos into expanding space. In its infancy, the universe was an opaque, hot soup of ionized gas and particles before stars ever coalesced.

Now hear the Quran in Surah Al-Anbiya, verse 30: 'Have those who disbelieved not considered that the heavens and the earth were a joined entity (ratqan), and We separated them (fataqnahuma)?' And in Surah Fussilat, verse 11: 'Then He directed Himself to the heaven while it was smoke (dukhān).' The Arabic term 'ratq' means sewn or fused together, and 'fatq' means torn apart. Describing the early ionized plasma as 'smoke' matches the cosmological reality of the early universe with stunning poetic fidelity.`
    },
    {
      id: "water-cycle",
      title: {
        en: "The Hydrological Water Cycle",
        ur: "بارش اور پانی کا ہائیڈرولوجیکل چکر"
      },
      category: "hydrology",
      estimatedDuration: "2 min 30 sec",
      audioHook: "کیا آپ جانتے ہیں کہ پینے کا میٹھا پانی جو زمین کے اندر کنوؤں سے نکلتا ہے، دراصل کہاں سے آتا ہے؟",
      keyAyah: "أَلَمْ تَرَ أَنَّ اللَّهَ أَنزَلَ مِنَ السَّمَاءِ مَاءً فَسَلَكَهُ يَنَابِيعَ فِي الْأَرْضِ (الزمر: 21)",
      scientificFact: "Precipitation, soil infiltration, and groundwater recharge through aquifers (Bernard Palissy, 1580).",
      script_ur: `قدیم یونان کے عظیم فلسفی ارسطو اور افلاطون مانتے تھے کہ زمین کے اندر جو میٹھے پانی کے چشمے ابلتے ہیں، وہ دراصل سمندر کی گہرائیوں سے اٹھنے والے پانی سے بنتے ہیں جو زیرِ زمین خفیہ راستوں سے پہاڑوں تک پہنچتا ہے۔ ان کے نزدیک بارش کا پانی تو مٹی کی اوپری سطح ہی سے بہہ جاتا تھا۔

یہ غلط نظریہ سولہویں صدی عیسوی تک مانا جاتا رہا، جب برنارڈ پالیسی نے پہلی بار ثابت کیا کہ اصل میں بارش کا پانی ہی زمین میں جذب ہو کر زیرِ زمین واٹر ٹیبل اور چشمے بناتا ہے۔

لیکن حیرت انگیز بات یہ ہے کہ ساتویں صدی کے قرآن نے یہ پورا سائنسی عمل کتنی صفائی سے بیان کیا۔ سورۃ الزمر کی آیت 21 میں فرمایا گیا:
"کیا تم نے نہیں دیکھا کہ اللہ نے آسمان سے پانی برسایا، پھر اس کو زمین کے اندر چشموں اور جھرنوں کی شکل میں داخل کر دیا؟"
اور سورۃ المؤمنون میں فرمایا:
"اور ہم نے آسمان سے ایک ناپ تول کے ساتھ پانی اتارا، پھر اسے زمین میں ٹھہرا دیا۔"

ہواؤں کا بادلوں کو اٹھانا، بارش کا برسنا اور اس کا زمین کی تہوں میں اتر کر محفوظ ذخیرہ بن جانا—یہ ہے ہائیڈرولوجیکل واٹر سائیکل جو قرآن نے صدیوں پہلے سمجھا دیا۔`,
      script_roman: `Arastoo aur Plato jaise purane philosophers samajhte the ke zameen ke andar ke chashmay samandar ke paani se bante hain. Woh yeh nahi jaante the ke barish ka paani zameen ke andar ja kar underground springs banata hai.

Yeh baat 16th century mein Bernard Palissy ne science ke zariye saabit ki.

Lekin Quran Majeed ne 1400 saal pehle Surah Az-Zumar mein farmaya: "Kya tum ne nahi dekha ke Allah ne aasmaan se paani barsaya, phir usay zameen ke andar chashmon ki shakal mein dakhil kar diya?"
Aur Surah Al-Mu'minun mein farmaya ke hum ne paani ko zameen mein thehra diya. Barish ka aana, mitti mein jazb hona aur subterranean aquifers mein chashmay banana—yeh pura water cycle Quran ne wazeh kar diya tha.`,
      script_en: `For centuries, ancient thinkers from Plato to Aristotle believed that underground freshwater springs were fed by subterranean sea waters forced upward through mysterious underground caverns. They did not believe rainwater could penetrate deeply enough to replenish springs.

It wasn't until 1580 that French engineer Bernard Palissy demonstrated modern infiltration theory—proving that rainfall seeps deep into the soil to recharge underground aquifers.

Yet look at the Quran, revealed in the 7th century. Surah Az-Zumar, verse 21 states: 'Do you not see that Allah sends down rain from the sky and makes it flow into springs in the earth?' And Surah Al-Mu'minun, verse 18: 'And We sent down from the sky water in measure, and We lodged it in the earth.' Evaporation, cloud formation, precipitation, and soil infiltration—the complete hydrological cycle articulated long before modern geology.`
    },
    {
      id: "mountains-as-stabilizers",
      title: {
        en: "Mountains as Stabilizers (Isostasy & Deep Roots)",
        ur: "پہاڑوں کی گہری جڑیں اور زمین کا توازن (آئسوسٹیسی)"
      },
      category: "geology",
      estimatedDuration: "2 min 35 sec",
      audioHook: "کیا پہاڑ صرف زمین پر ابھرے ہوئے پتھروں کے ڈھیر ہیں، یا ان کے نیچے خیمے کی میخوں کی طرح گہری جڑیں چھپی ہیں؟",
      keyAyah: "وَالْجِبَالَ أَوْتَادًا (النبأ: 7) اور وَأَلْقَىٰ فِي الْأَرْضِ رَوَاسِيَ أَن تَمِيدَ بِكُمْ (النحل: 15)",
      scientificFact: "Airy-Heiskanen model of crustal isostasy reveals mountains have subterranean crustal roots up to 5-6 times their surface height.",
      script_ur: `جب ہم ماؤنٹ ایورسٹ یا کے ٹو جیسے فلک بوس پہاڑوں کو دیکھتے ہیں، تو ہمیں لگتا ہے کہ یہ بس زمین کے اوپر ابھرے ہوئے چٹانوں کے بڑے بڑے مینار ہیں۔

لیکن انیسویں صدی کے وسط میں جب جیولوجسٹ سر جارج ایری نے ہمالیہ کے قریب کششِ ثقل کی پیمائش کی، تو سائنس دان دنگ رہ گئے۔ انہوں نے دریافت کیا کہ پہاڑ زمین کے اوپر جتنا نظر آتا ہے، اس سے کئی گنا زیادہ اس کی جڑیں زمین کے اندر مینٹل (Mantle) کے اندر دھنسی ہوئی ہیں۔ اسے جیولوجی میں 'آئسوسٹیسی' (Isostasy) کہتے ہیں۔ بالکل ویسے جیسے سمندر میں تیرتے ہوئے برف کے تودے (Iceberg) کا اصل حصہ پانی کے اندر چھپا ہوتا ہے یا خیمے کو طوفان سے بچانے کے لیے لکڑی کی میخیں زمین میں گہری ٹھونکی جاتی ہیں۔

اب ذرا چودہ سو سال پہلے کے عرب صحرا کا تصور کیجیے۔ اس وقت قرآن نے سورۃ النبأ، آیت 7 میں ایک ہی لفظ استعمال کیا:
"وَالْجِبَالَ أَوْتَادًا — اور پہاڑوں کو میخیں (Pegs) بنایا۔"
اور سورۃ النحل میں فرمایا:
"اور اس نے زمین پر لنگر انداز پہاڑ ڈال دیے تاکہ وہ تمہیں لے کر ڈگمگائے نا۔"

کیا کوئی انسان چودہ سو سال پہلے بنا کسی جدید سینسر اور سیسمولوجی کے یہ جان سکتا تھا کہ پہاڑ اوپر نہیں بلکہ زمین کی تہوں میں گہری جڑوں والے لنگر ہیں؟ ہرگز نہیں۔`,
      script_roman: `Humein lagta hai ke pahaad sirf zameen ke oopar kharay hain. Lekin 19th century mein Sir George Airy ne daryaft kiya ke pahaaron ki gehri roots yaani jarrein zameen ke andar dhassti hain, bilkul aese jaise kisi tent ko rokay rakhne ke liye zameen mein meikhein (pegs) thoki jaati hain.

Isay geology mein 'Isostasy' kehte hain, jo zameen ki crust ko stabilize karti hai.

1400 saal pehle Quran Majeed ne Surah An-Naba mein farmaya: "Wal-jibaala awtada — Aur pahaadon ko meikhein banaya." Aur farmaya ke zameen mein pahaad is liye jamaye taake zameen larzay na. Meikh yaani peg ka kaam hi yeh hota hai ke uska bara hissa zameen ke andar hota hai taake oopar ka hissa qaim rahe. Subhan Allah, yeh kitna behtareen silsila hai.`,
      script_en: `When we gaze upon majestic mountain ranges like the Himalayas, we perceive them merely as elevated masses of rock sitting on the surface.

In 1855, Sir George Airy proposed a revolutionary geological concept: just like icebergs floating on water, mountains must have immense subterranean roots extending tens of kilometers into the Earth's molten mantle to maintain equilibrium. This phenomenon is known as isostasy. A mountain’s underground root can be five to six times deeper than its visible height above ground!

Now consider Surah An-Naba, verse 7, revealed fourteen centuries ago: 'And the mountains as pegs (awtād).' A tent peg is structurally driven deep into the soil with only its top showing, serving to stabilize the entire structure. The Quran further explains in Surah An-Nahl that mountains serve as stabilizers lest the crust oscillate with you. A more vivid and accurate description of crustal isostasy could not be imagined.`
    },
    {
      id: "embryo-development-stages",
      title: {
        en: "Human Embryo Development Stages",
        ur: "انسانی جنین کی تخلیق کے مراحل"
      },
      category: "embryology",
      estimatedDuration: "3 min 00 sec",
      audioHook: "ماں کے پیٹ کے اندھیروں میں ایک ننھا سا قطرہ کس طرح ہڈیوں اور گوشت کا مکمل انسان بنتا ہے؟",
      keyAyah: "ثُمَّ خَلَقْنَا النُّطْفَةَ عَلَقَةً فَخَلَقْنَا الْعَلَقَةَ مُضْغَةً فَخَلَقْنَا الْمُضْغَةَ عِظَامًا فَكَسَوْنَا الْعِظَامَ لَحْمًا (المؤمنون: 14)",
      scientificFact: "Carnegie stages of human embryogenesis: blastocyst implantation, leech-like somite morphology (alaqa), chewed-like somites (mudghah), osteogenesis, and myogenesis.",
      script_ur: `قدیم دنیا میں انسانی پیدائش کے بارے میں عجیب و غریب توہمات تھے۔ سترہویں صدی تک یورپ کے ڈاکٹر مانتے تھے کہ مرد کے نطفے میں ایک ننھا سا پورا انسان پہلے سے بنا بنایا موجود ہوتا ہے جو صرف ماں کے پیٹ میں جا کر بڑا ہوتا ہے۔ کسی کو یہ معلوم نہیں تھا کہ تخلیق بتدریج مراحل سے گزرتی ہے۔

بیسویں صدی میں جب الیکٹران مائکروسکوپ ایجاد ہوئی، تو دنیا کے مایہ ناز کینیڈین ماہر جنینیات پروفیسر کیتھ مور (Prof. Keith Moore) نے جب قرآن کے الفاظ دیکھے تو وہ حیران رہ گئے۔

قرآن مجید کی سورۃ المؤمنون، آیت 14 میں جنین کے بننے کا ایک بے مثال سلسلہ بیان ہوا ہے:
پہلے 'نطفہ' (خلط شدہ قطرہ)،
پھر 'علقہ'۔ عربی میں 'علقہ' کے تین معنی ہیں: جونک (Leech)، لٹکی ہوئی چیز، اور جما ہوا خون۔ جب الیکٹران مائکروسکوپ سے چوبیس دن کے جنین کو دیکھا جائے تو وہ ہو بہو جونک کی شکل کا ہوتا ہے اور ماں کے رحم کی دیوار سے لٹک کر خون چوستا ہے!
اس کے بعد 'مضغہ'۔ یعنی چبایا ہوا گوشت کا لوتھڑا۔ جنین کی پیٹھ پر ابھرنے والے ابھار (Somites) ایسے لگتے ہیں جیسے دانتوں کے نشانات ہوں۔
پھر 'عظام' یعنی ہڈیاں بنتی ہیں، اور آخر میں 'لحم' یعنی پٹھے اور گوشت ان ہڈیوں پر چڑھایا جاتا ہے۔

پروفیسر کیتھ مور نے اعتراف کیا کہ یہ باریک ترین تفصیلات چودہ سو سال پہلے کسی انسان کے بس کی بات نہیں تھیں، یہ صرف خالقِ کائنات کا کلام ہے۔`,
      script_roman: `Purane zamane mein log sochte the ke insaan pehle se hi mukammal chhota sa hota hai jo maang ke pait mein bas bara hota hai. Kisi ko stages ka pata nahi tha.

Lekin modern embryology ke baap Professor Keith Moore ne jab Quran Majeed ki Surah Al-Mu'minun ki aayat 14 padhi toh woh hairan reh gaye.

Quran ne stages bataye: Pehle 'Nutfa' (fertilized drop), phir 'Alaqa' (jo leech yaani jonk ki tarah latki hui cheez hoti hai jo maang ke rehm se chipakti hai), phir 'Mudghah' (chabay hue gosht ka lothra jis par somites daanton ke nishan jaise lagte hain), phir haddiyan banna aur aakhir mein un par gosht aur muscle chadhna. Yeh sequential stages modern science ne electron microscope se 20th century mein confirm kiye.`,
      script_en: `In the ancient world, human reproduction was shrouded in myths. For centuries, European scholars believed in 'preformationism'—the idea that a fully formed miniature human existed inside sperm cells, merely growing in size within the womb.

In the 1980s, one of the world's leading authorities on human embryology, Professor Keith Moore of the University of Toronto, analyzed the Quranic descriptions of embryonic growth.

Surah Al-Mu'minun, verse 14 outlines a precise sequence: first a 'Nutfa' (zygote), then an 'Alaqa'. The Arabic word 'Alaqa' uniquely means three things simultaneously: a leech, a clinging thing, and a blood clot. Under an electron microscope, a 24-day embryo is literally clinging to the uterine wall and visually mirrors the segmented anatomy of a leech! Next is 'Mudghah'—a chewed lump, precisely describing the appearance of somites which look like teeth imprints. Finally, cartilage models (bones) form, which are then clothed in muscle tissue. The sequential accuracy without microscope technology remains astonishing.`
    },
    {
      id: "iron-sent-down",
      title: {
        en: "Iron Sent Down (Supernova Nucleosynthesis)",
        ur: "لوہے کا آسمان سے اتارا جانا (سپر نووا نیوکلیوسینتھسز)"
      },
      category: "astrophysics",
      estimatedDuration: "2 min 40 sec",
      audioHook: "کیا آپ جانتے ہیں کہ ہمارے خون میں دوڑنے والا اور زمین کی عمارتوں میں لگا لوہا اس زمین پر پیدا ہی نہیں ہوا تھا؟",
      keyAyah: "وَأَنزَلْنَا الْحَدِيدَ فِيهِ بَأْسٌ شَدِيدٌ وَمَنَافِعُ لِلنَّاسِ (الحدید: 25)",
      scientificFact: "Iron atoms cannot be forged in standard solar fusion; they require the extreme temperatures of core-collapse supernovae and meteoritic delivery.",
      script_ur: `سوچیے ذرا... سونا، چاندی، تانبا، یہ سب عناصر زمین کی پرانی تاریخ کا حصہ ہیں۔ لیکن ایٹمی طبیعیات (Nuclear Physics) اور فلکیات نے ایک ایسا انکشاف کیا جس نے دنیا کو ہلا کر رکھ دیا۔

سائنس بتاتی ہے کہ ہمارا سورج اور نظامِ شمسی اتنی گرمی اور توانائی پیدا ہی نہیں کر سکتے کہ لوہے (Iron) کا ایٹم بن سکے۔ لوہا بنانے کے لیے کروڑوں ڈگری سینٹی گریڈ درجہ حرارت چاہیے ہوتا ہے جو صرف دیو ہیکل ستاروں کے پھٹنے، یعنی 'سپر نووا' (Supernova) کے وقت پیدا ہوتا ہے۔ جب وہ دور دراز ستارے پھٹے، تو اربوں ٹن لوہا خلا میں بکھر گیا اور شہابِ ثاقب اور الٹاؤں کی شکل میں ہماری زمین پر برس پڑا۔ ہماری زمین کا سارا لوہا خلا سے آیا ہے۔

اب قرآن مجید کی سورۃ الحدید، آیت 25 پر غور کیجیے:
"اور ہم نے لوہے کو اتارا (وَأَنزَلْنَا الْحَدِيدَ)، جس میں سخت ہیبت و طاقت ہے اور لوگوں کے لیے فائدے ہیں۔"

قرآن نے یہ نہیں کہا کہ ہم نے زمین میں لوہا 'پیدا کیا' یا 'بنایا'، بلکہ خاص لفظ استعمال کیا: 'انزلنا'—یعنی ہم نے اسے آسمان سے نازل کیا، اتارا! کیا چودہ سو سال پہلے کسی ریگستانی انسان کو سپر نووا نیوکلیوسینتھسز کا علم تھا؟ ہرگز نہیں۔ یہ الفاظ خود اپنی سچائی کی گواہی دے رہے ہیں۔`,
      script_roman: `Nuclear physics ne ek aesa inkishaf kiya jis ne sab ko heran kar diya. Science kehti hai ke hamare sooraj mein itni taaqat hi nahi ke wo Iron yaani lohe ka atom bana sake.

Lohey ka atom sirf tab banta hai jab bohat baray sitare phat-te hain, jise Supernova kehte hain. Jab woh sitare phatay toh loha meteorites ki shakal mein aasmaan se hamari zameen par gira.

Aur Quran Majeed ki Surah Al-Hadid mein Allah Ta'ala ne farmaya: "Wa Anzalnal-Hadeeda — Aur hum ne lohey ko utaara, jis mein sakht taaqat aur logon ke liye fawaid hain." Quran ne yeh nahi kaha ke zameen mein loha paida kiya, balke lafz bola 'Utara'! Aasmaan se lohey ka barsna aaj modern astrophysics ka certified fact hai.`,
      script_en: `The iron in your hemoglobin, and in the steel beams around you, holds a cosmic origin story. Nuclear astrophysics reveals that our solar system lacked the energy to synthesize iron. 

Iron nucleosynthesis requires core temperatures exceeding hundreds of millions of degrees—conditions found only inside the cores of dying, supermassive stars. When these massive stars collapsed into cataclysmic supernovae, they blasted unfathomable quantities of iron across space, which subsequently pelted the newborn Earth via meteorites billions of years ago.

Now reflect on Surah Al-Hadid, verse 25: 'And We sent down iron (anzalnā al-ḥadīd), in which is great military might and benefits for mankind.' The Quran did not say 'We created iron in the soil.' It specifically employed the Arabic verb 'Anzalna'—meaning 'We sent down from above.' A breathtaking astronomical fact inscribed centuries before stellar spectroscopy.`
    },
    {
      id: "barrier-between-seas",
      title: {
        en: "Barrier Between Seas (Halocline & Pycnocline)",
        ur: "دو سمندروں کے درمیان حدِ فاصل (ہیلوکلائن و پکنوکلائن)"
      },
      category: "oceanography",
      estimatedDuration: "2 min 30 sec",
      audioHook: "جب دو سمندر آپس میں ملتے ہیں، تو ان کا پانی آپس میں فورا گھل مل کر ایک کیوں نہیں ہو جاتا؟",
      keyAyah: "مَرَجَ الْبَحْرَيْنِ يَلْتَقِيَانِ * بَيْنَهُمَا بَرْزَخٌ لَّا يَبْغِيَانِ (الرحمن: 19-20)",
      scientificFact: "Haloclines and pycnoclines maintain distinct salinities, water densities, and temperatures at convergence zones like the Strait of Gibraltar.",
      script_ur: `بحیرہ روم (Mediterranean Sea) اور بحر اوقیانوس (Atlantic Ocean) جہاں آبنائے جبرالٹر پر ملتے ہیں، وہاں ایک عجیب نظارہ دیکھنے کو ملتا ہے۔ دونوں سمندروں کا پانی آمنے سامنے ہے، مگر درمیان میں ایک نادیدہ دیوار ہے جو دونوں کو الگ رکھتی ہے۔

جدید سمندری سائنس (Oceanography) نے بتایا کہ ہر سمندر کے پانی کا درجہ حرارت، نمکیات کا تناسب اور کثافت (Density) مختلف ہوتی ہے۔ جب یہ دو مختلف کثافتوں والے پانی ملتے ہیں، تو ان کے درمیان ایک حد فاصل بن جاتی ہے جسے سائنس میں 'ہیلوکلائن' اور 'پکنوکلائن' کہتے ہیں۔ سطح کے تناؤ کی وجہ سے دونوں پانی آپس میں فوراً نہیں ملتے، بلکہ دونوں اپنی اپنی خصوصیات اور سمندری مخلوقات کو الگ الگ قائم رکھتے ہیں۔

قرآن مجید کی سورۃ الرحمن میں چودہ سو سال پہلے فرمایا گیا:
"اس نے دو سمندروں کو رواں کیا جو باہم مل جاتے ہیں، ان کے درمیان ایک پردہ (برزخ) حائل ہے جس سے وہ آگے نہیں بڑھتے۔"

نہ اس دور میں سمندری لیبارٹریاں تھیں، نہ کثافت ناپنے کے آلات، لیکن قرآن نے اس نادیدہ سمندری پردے کو انسان کے سامنے سچائی کے ساتھ بیان کر دیا۔`,
      script_roman: `Strait of Gibraltar par jab Mediterranean Sea aur Atlantic Ocean miltay hain, toh dono ka paani aapas mein foran mix nahi hota. Dono ke darmiyan aik nadeeda parda rehta hai.

Modern oceanography ne bataya ke dono samandaron ka salinity (namak), density aur temperature alag hota hai, jis ki wajah se un ke darmiyan 'pycnocline' barrier ban jata hai.

Quran Majeed ki Surah Ar-Rahman mein farmaya gaya: "Marajal-bahrayni yaltaqiyaan, baynahuma barzakhul-laa yabghiyaan — Us ne do samandaron ko rawani di jo aapas mein miltay hain, unke darmiyan aik barzakh (parda) hai jisse wo aagay nahi barhte." Yeh nadeeda parda aaj drone aur satellite cameras se saaf nazar aata hai.`,
      script_en: `Where the Mediterranean Sea and the Atlantic Ocean meet at the Strait of Gibraltar, something extraordinary happens: their waters touch, yet they do not homogenize immediately.

Modern oceanography revealed that differences in salinity, water density, and temperature create physical convergence fronts known as haloclines and pycnoclines. Surface tension acts as an invisible barrier, preserving the distinct ecological and chemical identity of each body of water for hundreds of kilometers.

Fourteen centuries ago, Surah Ar-Rahman, verses 19-20 declared: 'He released the two seas, meeting together; between them is a barrier (barzakh) which neither transgresses.' Revealed to an audience living in the desert with no marine research vessels or salinity probes, this verse stands as an unmistakable marvel.`
    },
    {
      id: "orbits-sun-moon",
      title: {
        en: "Orbital Motions of the Sun and Moon",
        ur: "سورج اور چاند کی فلکیاتی گردش اور تیرنا"
      },
      category: "astronomy",
      estimatedDuration: "2 min 30 sec",
      audioHook: "کیا سورج ساکن کھڑا ہے، یا وہ بھی پوری رفتار سے اپنی کہکشاں کے اندر تیر رہا ہے؟",
      keyAyah: "وَهُوَ الَّذِي خَلَقَ اللَّيْلَ وَالنَّهَارَ وَالشَّمْسَ وَالْقَمَرَ كُلٌّ فِي فَلَكٍ يَسْبَحُونَ (الأنبیاء: 33)",
      scientificFact: "The Sun is not static; it orbits the Galactic Center of the Milky Way at 220 km/s while planets travel along a dynamic helical path.",
      script_ur: `پرانے زمانے میں انسان سمجھتا تھا کہ زمین ساکن ہے اور سورج اس کے گرد چکر لگاتا ہے۔ پھر سولہویں صدی میں کوپرنیکس اور بعد میں سائنسدانوں نے کہا کہ سورج مرکز میں ساکن کھڑا ہے اور تمام سیارے اس کے گرد گھومتے ہیں۔

لیکن جدید فلکی طبیعیات (Astrophysics) نے بیسویں صدی میں ثابت کیا کہ سورج بالکل ساکن نہیں ہے! سورج اپنے تمام سیاروں کو ساتھ لیے، ہماری ملکی وے کہکشاں کے مرکز کے گرد 220 کلو میٹر فی سیکنڈ کی ناقابلِ یقین رفتار سے ایک طویل مدار میں تیر رہا ہے۔

قرآن مجید کی سورۃ الانبیاء، آیت 33 میں ارشاد ہوتا ہے:
"اور وہی ہے جس نے رات اور دن اور سورج اور چاند کو پیدا کیا، سب کے سب ایک ایک فلک میں تیر رہے ہیں (يَسْبَحُونَ)۔"

غور کیجیے لفظ 'یسبحون' پر۔ عربی میں 'سباحت' کسی مائع میں تیرنے یا تیرتی ہوئی حرکت کو کہتے ہیں۔ سورج، چاند اور تمام اجرامِ فلکی خلا کے اندر ٹھوکر کھائے بغیر رواں دواں تیر رہے ہیں۔ سورج کا بھی اپنا مدار ہے اور چاند کا بھی، اور کوئی کسی کے راستے میں ٹکراتا نہیں۔`,
      script_roman: `Pehle log sochte the ke sooraj zameen ke gird ghoomta hai. Phir science ne kaha sooraj stationary hai aur zameen ghoomti hai. Lekin 20th century mein modern astronomy ne bataya ke sooraj bhi bilkul stationary nahi hai!

Sooraj hamari Milky Way galaxy ke gird 220 kilometers per second ki raftaar se daur raha hai aur uske sath pura solar system tair raha hai.

Quran Majeed ki Surah Al-Anbiya aayat 33 mein farmaya: "Kul-lun fee falakin yasbahoon — Sab ke sab apne apne madaar (orbit) mein tair rahe hain." Arbi mein 'Yasbahoon' tairne ko kehte hain. Space ke andar gravitational field mein sooraj aur chaand ka tairna... yeh Quran ka kitna khoobsurat aur scientific bayaan hai.`,
      script_en: `For millennia, geocentric astronomy held that the Sun orbited a stationary Earth. In the 16th century, Copernicus proposed heliocentrism, but early modern science assumed the Sun was anchored statically at the center of the universe.

Only 20th-century astrophysics uncovered the truth: the Sun is not stationary at all. Our Sun, along with the entire solar system, hurtles around the Milky Way’s galactic core at an astonishing 220 kilometers per second, taking roughly 230 million years to complete a single galactic year.

Surah Al-Anbiya, verse 33 states: 'And it is He who created the night and the day and the sun and the moon; all in an orbit are swimming (yasbaḥūn).' The Arabic verb 'yasbaḥūn' denotes fluid, gliding motion like swimming in water. Planets and stars do not travel on rigid rails; they glide smoothly through gravitational spacetime curvature.`
    },
    {
      id: "honey-bee-and-healing",
      title: {
        en: "The Honeybee, Navigation & Medicine",
        ur: "شہد کی مکھی، راستہ شناسی اور شفاء"
      },
      category: "biology",
      estimatedDuration: "2 min 40 sec",
      audioHook: "کیا آپ جانتے ہیں کہ ہزاروں سال سے انسان شہد کی مکھی کو نر سمجھتا رہا، جبکہ قرآن نے اسے مادہ کہہ کر پکارا؟",
      keyAyah: "وَأَوْحَىٰ رَبُّكَ إِلَى النَّحْلِ أَنِ اتَّخِذِي مِنَ الْجِبَالِ بُيُوتًا... يَخْرُجُ مِن بُطُونِهَا شَرَابٌ مُّخْتَلِفٌ أَلْوَانُهُ فِيهِ شِفَاءٌ لِّلنَّاسِ (النحل: 68-69)",
      scientificFact: "Worker bees are strictly sterile females that perform navigation, foraging, and honey synthesis; honey contains proven antibacterial hydrogen peroxide and methylglyoxal.",
      script_ur: `شیکسپیئر جیسے عظیم ادیبوں کے دور تک انسان یہی سمجھتا رہا کہ شہد کی مکھیوں کے چھتے کا سردار 'بادشاہ' ہوتا ہے اور نر مکھیاں شہد بناتی ہیں۔

لیکن ماڈرن اینٹومولوجی (کیڑوں کی سائنس) نے ثابت کیا کہ چھتے کی ملکہ مادہ ہوتی ہے، اور وہ تمام مکھیاں جو چھتہ بناتی ہیں، میلوں دور جا کر رس چوستی ہیں اور شہد تیار کرتی ہیں، وہ سب کی سب مادہ (Female Worker Bees) ہوتی ہیں، نر مکھیاں تو صرف تولید کے کام آتی ہیں۔

اب قرآن کی سورۃ النحل کھولیے۔ اللہ تعالیٰ نے شہد کی مکھی کو مخاطب کرتے ہوئے تمام صیغے مؤنث (Female) کے استعمال کیے: "اتَّخِذِي" (تو بنا، مادہ کے لیے)، "كُلِي" (تو کھا، مادہ کے لیے)، اور "فَاسْلُكِي" (تو چل اپنے رب کے راستوں پر، مادہ کے لیے)!

اور آگے فرمایا: "اس کے پیٹ سے ایک پینے کی چیز نکلتی ہے جس کے مختلف رنگ ہیں، جس میں لوگوں کے لیے شفا ہے۔" آج میڈیکل سائنس مان چکی ہے کہ شہد میں ہائیڈروجن پر آکسائیڈ اور اینٹی بیکٹیریل مادے ہوتے ہیں جو زخموں اور بیماریوں کے علاج میں کمال کی شفا بخشتے ہیں۔`,
      script_roman: `Sadiyon tak log samajhte the ke shehad ki makkhiyon ka leader 'King' hota hai aur nar makkhiyan shehad banati hain.

Lekin modern biology ne saabit kiya ke chhatay ki tamamm worker bees jo ras choos kar laati hain aur chhatta banati hain, wo sab female hoti hain!

Quran Majeed ki Surah An-Nahl mein Allah Ta'ala ne arbi grammer ke mutabiq female verbs use kiye: 'Ittakhidhi' (tu ghar bana, aurat ke liye), 'Kuli' (tu kha), aur 'Fasluki' (tu chal). Aur farmaya ke uske pait se aesa sharbat nikalta hai jis mein logon ke liye shifa hai. Aaj science manti hai ke honey aik qudrati antibacterial medicine hai.`,
      script_en: `Until the 17th century, naturalists—including William Shakespeare—spoke of the 'King Bee' ruling the hive and assumed male bees did the building and foraging.

Modern entomology revolutionized this understanding: all foraging, hive-building, and honey synthesis are carried out exclusively by sterile female worker bees. Male drones perform no labor in food production.

Now listen to the grammar of the Quran in Surah An-Nahl, verses 68-69. Every verb commanding the bee is specifically in the Arabic female form: 'Ittakhidhī' (build, female), 'Kulī' (eat, female), and 'Faslukī' (follow, female). The verse continues: 'There emerges from their bellies a drink, varying in colors, in which there is healing for people.' Today, medical laboratories worldwide validate honey’s potent wound-healing, antibacterial, and enzymatic properties.`
    },
    {
      id: "deep-ocean-internal-waves",
      title: {
        en: "Deep Ocean Internal Waves & Photic Layers",
        ur: "گہرے سمندر کی اندرونی لہریں اور روشنی کی تہیں"
      },
      category: "oceanography",
      estimatedDuration: "2 min 40 sec",
      audioHook: "سمندر کی تہہ میں اتنا اندھیرا ہوتا ہے کہ اگر انسان اپنا ہاتھ نکالے تو خود اسے بھی نہ دیکھ سکے!",
      keyAyah: "أَوْ كَظُلُمَاتٍ فِي بَحْرٍ لُّدِّيٍّ يَغْشَاهُ مَوْجٌ مِّن فَوْقِهِ مَوْجٌ مِّن فَوْقِهِ سَحَابٌ ۚ ظُلُمَاتٌ بَعْضُهَا فَوْقَ بَعْضٍ (النور: 40)",
      scientificFact: "Oceanic internal waves propagate beneath the surface along density interfaces (pycnoclines); solar photic zone reaches absolute darkness below 200m to 1000m.",
      script_ur: `سوچیے، اگر آپ کسی گہرے سمندر میں بغیر کسی روشنی کے غوطہ لگائیں، تو دو سو میٹر نیچے جاتے ہی سورج کی نیلی روشنی بھی غائب ہونا شروع ہو جاتی ہے، اور ایک ہزار میٹر کی گہرائی پر مکمل اور گہرا اندھیرا چھا جاتا ہے جہاں زندگی صرف بائیو لیومینیسینس یعنی جانداروں کی اپنی روشنی کے بل پر چلتی ہے۔

لیکن سمندر کی اس گہرائی میں ایک اور راز چھپا ہے۔ بیسویں صدی میں آبدوزوں (Submarines) اور سائنسی آلات نے دریافت کیا کہ سمندر میں صرف سطح پر لہریں نہیں ہوتیں، بلکہ ٹھنڈے اور گرم پانی کی تہوں کے درمیان اندرونی لہریں (Internal Waves) چلتی ہیں جو سطح سے سینکڑوں میٹر نیچے لہراتی ہیں۔

اب سورۃ النور کی آیت 40 سنیے:
"یا پھر اس کی مثال ایسی ہے جیسے کسی گہرے سمندر کی تاریکیاں، جسے ایک لہر نے ڈھانپ رکھا ہو، اس کے اوپر ایک اور لہر ہو، اور اس کے اوپر بادل ہوں! تاریکیاں ہیں ایک پر ایک چڑھی ہوئی، اگر وہ اپنا ہاتھ نکالے تو اسے بھی نہ دیکھ پائے۔"

غور کیجیے: ایک لہر، اس کے اوپر دوسری لہر، اور پھر اندھیروں کی تہیں! چودہ سو سال پہلے کسی غوطہ خور کے پاس اتنی گہرائی میں جانے کا تصور بھی نہیں تھا، مگر قرآن نے اندرونی لہروں اور گہرے سمندر کے مکمل اندھیرے کا ایسا نقشہ کھینچا جو دلوں کو دہلا دیتا ہے۔`,
      script_roman: `Samandar ki gehrai mein 1000 meters par aesa tareek andhera hota hai jahan roshni ka aik zarra bhi nahi pohnchta. Aur modern submarines ne daryaft kiya ke samandar ki satah ke neechay bhi internal waves yaani andaruni lehrein chalti hain.

Quran Majeed ki Surah An-Nur aayat 40 mein farmaya: "Jese kisi gehre samandar ki tareekiyan, jise aik lehar ne dhaanp rakha ho, uske oopar aik aur lehar ho, aur uske oopar baadal! Andhere par andhera chhaya hua, ke agar insaan apna haath nikaale toh usay bhi na dekh sakay."

Pehle neechay ki lehar, phir oopar ki lehar, phir mukammal andhera. Yeh manzar submarine cameras ke baghair jaan pana na-mumkin tha. Subhan Allah!`,
      script_en: `Descend into the open ocean without artificial light, and at 200 meters, sunlight fades into twilight. At 1,000 meters, you enter the aphotic bathypelagic zone—pitch, absolute darkness where even your hand inches from your face is entirely invisible.

Furthermore, oceanographers operating sonar in the mid-20th century discovered 'internal waves'—massive underwater swells that ripple beneath the sea surface at pycnocline density boundaries.

Listen to Surah An-Nur, verse 40: 'Or like darknesses within an unfathomable sea which is covered by a wave, above which is a wave, above which is a cloud—darknesses, some of them upon others. When one puts out his hand, he can hardly see it.' A wave beneath a surface wave, shrouded under clouds, descending into total optical extinction. Recorded in a book revealed to a Prophet who never boarded a marine vessel.`
    },
    {
      id: "skin-pain-receptors",
      title: {
        en: "Cutaneous Pain Receptors in Human Skin",
        ur: "انسانی جلد میں درد کے حساس خلیات اور اعصابی نظام"
      },
      category: "medicine",
      estimatedDuration: "2 min 30 sec",
      audioHook: "جب کسی کی جلد مکمل طور پر جل جاتی ہے، تو اس کا درد ختم کیوں ہو جاتا ہے؟",
      keyAyah: "إِنَّ الَّذِينَ كَفَرُوا بِآيَاتِنَا سَوْفَ نُصْلِيهِمْ نَارًا كُلَّمَا نَضِجَتْ جُلُودُهُم جَبَّلْنَاهُمْ جُلُودًا غَيْرَهَا لِيَذُوقُوا الْعَذَابَ (النساء: 56)",
      scientificFact: "Cutaneous nociceptors in the epidermis/dermis detect thermal pain; full-thickness (third-degree) burns destroy these nerve endings, eliminating pain perception until tissue regenerates.",
      script_ur: `میڈیکل سائنس میں تیسرے درجے کی جلن (Third-degree burn) کو سب سے خطرناک مانا جاتا ہے، لیکن اس کی ایک عجیب بات یہ ہے کہ مریض کو تیسرے درجے میں درد محسوس ہونا بند ہو جاتا ہے۔ ایسا کیوں ہوتا ہے؟

کیونکہ ہماری جلد کی اوپری تہوں میں خاص اعصابی سرے ہوتے ہیں جنہیں نوسیسیپٹرز (Nociceptors) یا درد کے ریسیپٹرز کہا جاتا ہے۔ جب آگ جلد کو مکمل طور پر جلا کر راکھ کر دیتی ہے، تو یہ درد کے ریسیپٹرز ختم ہو جاتے ہیں، اور دماغ تک درد کا سگنل جانا بند ہو جاتا ہے۔ درد کو دوبارہ محسوس کرنے کے لیے نئی جلد کا ہونا لازمی ہے۔

اب چودہ سو سال پہلے نازل ہونے والی سورۃ النساء، آیت 56 کے الفاظ سنیے:
"جن لوگوں نے ہماری آیات کا انکار کیا، ہم انہیں عنقریب آگ میں جھونکیں گے۔ جب کبھی ان کی کھالیں پک کر جھلس جائیں گی، ہم ان کی کھالوں کو دوسری نئی کھالوں سے بدل دیں گے تاکہ وہ عذاب کا مزہ چکھتے رہیں۔"

قرآن نے درد کے احساس کو براہِ راست 'جلد' کے جلنے اور نئی جلد کے آنے سے جوڑا ہے۔ ساتویں صدی کے کسی طبیب کو یہ نہیں معلوم تھا کہ درد کا مرکز پٹھے یا ہڈیاں نہیں بلکہ جلد کے اندر موجود نرو اینڈنگز ہیں۔ یہ کلامِ الہی ہی ہو سکتا ہے۔`,
      script_roman: `Medical science mein Third-degree burn mein mareez ko dard mehsoos hona band ho jata hai kyunke jild ke andar ke pain receptors (nociceptors) jal kar khatam ho jaate hain. Dard dobara tabhi mehsoos ho sakta hai jab nayi jild aaye.

Quran Majeed ki Surah An-Nisa aayat 56 mein farmaya gaya: "Jab bhi unki khaalein jal kar jhulass jayengi, hum unki jildon ko doosri nayi jildon se badal denge taake wo azaab ka maza chakhein."

Ghaur karein ke dard ke ehsaas ko directly 'skin' ke badalne ke sath jora gaya hai. 1400 saal pehle kisi ko neuro-anatomy aur skin pain receptors ka ilm nahi tha.`,
      script_en: `In modern burn pathology, full-thickness or third-degree burns present a chilling clinical paradox: they are often painless. Why? Because the sensory nerve endings—nociceptors—situated within the dermis and epidermis have been completely obliterated. Without intact skin receptors, the brain registers no pain.

Fourteen centuries ago, Surah An-Nisa, verse 56 stated: 'Indeed, those who disbelieve in Our verses—We will drive them into a Fire. Every time their skins are roasted through, We will replace them with other skins so they may taste the punishment.'

The Quran explicitly tied the sensation of pain to the regeneration of skin tissue. Classical anatomy believed pain originated globally in bones or muscles, yet scripture pinpointed the sensory role of cutaneous tissue with clinical precision.`
    },
    {
      id: "prefrontal-cortex-lying",
      title: {
        en: "The Prefrontal Cortex & Moral Decision-Making",
        ur: "پیشانی کا اگلا دماغی حصہ اور جھوٹ کا کنٹرول سنٹر"
      },
      category: "neuroscience",
      estimatedDuration: "2 min 35 sec",
      audioHook: "جب انسان کوئی جھوٹ بولتا ہے یا گناہ کا ارادہ کرتا ہے، تو دماغ کا کون سا حصہ سب سے زیادہ متحرک ہوتا ہے؟",
      keyAyah: "كَلَّا لَئِن لَّمْ يَنتَهِ لَنَسْفَعًا بِالنَّاصِيَةِ * نَاصِيَةٍ كَاذِبَةٍ خَاطِئَةٍ (العلق: 15-16)",
      scientificFact: "The prefrontal cortex (frontopolar area behind the forehead) executes moral agency, impulse suppression, and conscious deceit (fMRI neuroimaging).",
      script_ur: `جب کوئی انسان سچ کو چھپا کر جان بوجھ کر جھوٹ گھڑتا ہے، تو اس کے سر کے اندر کیا چل رہا ہوتا ہے؟ جدید دور میں جب ایف ایم آر آئی (fMRI) مشینوں کے ذریعے انسانی دماغ کو اسکین کیا گیا، تو نیورو سائنٹسٹس نے ایک حیرت انگیز بات دیکھی۔

ہمارے سر کی پیشانی کے عین پیچھے دماغ کا جو حصہ ہے، جسے پری فرنٹل کورٹیکس (Prefrontal Cortex) کہتے ہیں، وہی انسان کے فیصلوں، ارادوں، اخلاقی انتخاب اور جھوٹ بولنے کا اصل کنٹرول روم ہے! جب انسان سچ بولتا ہے تو دماغ کو کم محنت کرنی پڑتی ہے، لیکن جھوٹ بولتے وقت پیشانی کا یہ اگلا حصہ بجلی کی طرح چمک اٹھتا ہے۔

اب سورۃ العلق کی آیات 15 اور 16 پڑھیے، جہاں ابو جہل کی سرکشی کا ذکر کرتے ہوئے فرمایا گیا:
"ہرگز نہیں! اگر وہ باز نہ آیا تو ہم اس کی پیشانی کے بال پکڑ کر گھسیٹیں گے، وہ پیشانی جو جھوٹی اور خطاکار ہے (نَاصِيَةٍ كَاذِبَةٍ خَاطِئَةٍ)۔"

سوچیے ذرا، قرآن نے پیشانی کے حصے یعنی 'ناصیۃ' کو خود 'جھوٹی اور خطاکار' قرار دیا۔ کھوپڑی کے اگلے حصے کو گناہ اور جھوٹ کا مرکز کہنا جدید نیورو سائنس کے عین مطابق ہے۔`,
      script_roman: `Jab insaan jhoot bolta hai, toh brain ke fMRI scan se pata chalta hai ke peshani ke peeche ka hissa—jise Prefrontal Cortex kehte hain—wohi decisions, planning aur jhoot bolne ko control karta hai.

Quran Majeed ki Surah Al-Alaq mein farmaya gaya: "Nasiyatin kaadhibatin khaati'ah — Aesi peshani jo jhooti aur khata-kaar hai!"

Quran ne insaan ki peshani ko 'jhooti aur khata-kaar' kaha. Neuroscientists aaj tasleem karte hain ke moral choices aur jhoot ka center yahi frontal lobe hai.`,
      script_en: `When a person constructs a conscious lie, which region of the brain coordinates the deception? Functional Magnetic Resonance Imaging (fMRI) has mapped the neurological center of deceit to the frontopolar prefrontal cortex—the cranial area directly behind the forehead.

This prefrontal lobe governs executive function, moral agency, emotional motivation, and deliberate falsehood. 

Now read Surah Al-'Alaq, verses 15-16: 'No! If he does not desist, We will surely drag him by the forelock—a lying, sinning forelock (nāṣiyatin kādhibatin khāṭi'ah).' Notice that the Quran did not call the person a liar here; it personified the 'forelock'—the frontal forehead region—as lying and sinning, attributing moral agency directly to the seat of executive brain function.`
    },
    {
      id: "protected-atmosphere-ceiling",
      title: {
        en: "The Atmosphere as a Protective Canopy",
        ur: "کرۂ فضائی اور اوزون تہہ: زمین کی محفوظ چھت"
      },
      category: "geophysics",
      estimatedDuration: "2 min 30 sec",
      audioHook: "اگر ہماری زمین کے اوپر فضا کی یہ نیلی چادر نہ ہوتی، تو چند ہی گھنٹوں میں یہاں کی زندگی کیوں خاک ہو جاتی؟",
      keyAyah: "وَجَعَلْنَا السَّمَاءَ سَقْفًا مَّحْفُوظًا ۖ وَهُمْ عَنْ آيَاتِهَا مُعْرِضُونَ (الأنبیاء: 32)",
      scientificFact: "Earth's atmosphere and magnetosphere (Van Allen belts) incinerate meteors and filter lethal solar ultraviolet and cosmic gamma rays.",
      script_ur: `ہماری زمین ایک پرخطر کائنات کے بیچوں بیچ گھوم رہی ہے۔ سورج سے ہر سیکنڈ مہلک الٹرا وائلٹ شعاعیں اور سولر ونڈز نکلتی ہیں، جبکہ خلا سے روزانہ کروڑوں شہابِ ثاقب گولی کی رفتار سے زمین کی طرف گرتے ہیں۔

لیکن ہمیں زمین پر کچھ محسوس کیوں نہیں ہوتا؟ کیونکہ ہماری زمین کے گرد کرۂ فضائی اور میگنیٹک فیلڈ کی ایک ایسی ڈھال لگی ہے جو اوزون گیس کے ذریعے جان لیوا تابکاری کو فلٹر کر دیتی ہے، اور فضا کی رگڑ سے شہابِ ثاقب راستے میں ہی جل کر خاک ہو جاتے ہیں۔ یہ فضا انسان کے لیے ایک مضبوط اور محفوظ چھت ہے۔

سورۃ الانبیاء، آیت 32 کے الفاظ پر غور کیجیے:
"اور ہم نے آسمان کو ایک محفوظ چھت (سَقْفًا مَّحْفُوظًا) بنا دیا، مگر وہ اس کی نشانیوں سے منہ موڑے ہوئے ہیں۔"

'محفوظ چھت'—کیا اس سے بہتر کوئی لفظ ہو سکتا ہے جو زمین کی حفاظت کرنے والی اوزون لیئر، مقناطیسی غلاف اور کرۂ فضائی کا احاطہ کر سکے؟`,
      script_roman: `Kainaat mein har waqt solar radiation aur lakhoon meteorites girtay hain. Lekin zameen ke gird atmosphere aur ozone layer aik protective shield ki tarah kaam karti hai jo khatarnak radiation ko rokti hai aur meteorites ko jala kar raakh kar deti hai.

Quran Majeed ki Surah Al-Anbiya aayat 32 mein farmaya: "Wa ja'alnas-samaa'a saqfan mahfooza — Aur hum ne aasmaan ko aik mehfooz chhat banaya."

Saqfan Mahfoozan yaani Protected Roof. Yeh alfaaz hamare atmospheric shield ka sab se behtareen khulasa hain.`,
      script_en: `Space is a lethal radiation sea. Solar flares and cosmic rays bombard planets, while millions of meteoroids plummet toward Earth daily at supersonic speeds.

Yet life thrives on Earth because our planet is enveloped by a multilayered atmospheric blanket and magnetosphere (the Van Allen belts). This invisible shield filters lethal ultraviolet and cosmic radiation while incinerating meteors into harmless ash through friction in the mesosphere.

Surah Al-Anbiya, verse 32 describes this reality with poetic perfection: 'And We made the sky a protected ceiling (saqfan maḥfūẓā), yet they turn away from its signs.' An airtight, protective dome guarding life on our fragile planet.`
    },
    {
      id: "pairs-in-all-creation",
      title: {
        en: "Pairs in All Creation: Biological & Subatomic Duality",
        ur: "ہر شے میں جوڑوں کا نظام: نباتاتی و جوہری توازن"
      },
      category: "physics",
      estimatedDuration: "2 min 40 sec",
      audioHook: "کیا جوڑوں کا نظام صرف انسانوں اور جانوروں تک محدود ہے، یا ایٹم کے اندر بھی مثبت اور منفی کا جوڑا موجود ہے؟",
      keyAyah: "وَمِن كُلِّ شَيْءٍ خَلَقْنَا زَوْجَيْنِ لَعَلَّكُمْ تَذَكَّرُونَ (الذاریات: 49) اور سُبْحَانَ الَّذِي خَلَقَ الْأَزْوَاجَ كُلَّهَا (یس: 36)",
      scientificFact: "Biological sexual duality across flora/fauna and fundamental particle-antiparticle symmetry in quantum physics (Paul Dirac, 1928).",
      script_ur: `قدیم زمانے میں لوگ یہی سمجھتے تھے کہ نر اور مادہ کا جوڑا صرف انسانوں، بھیڑ بکریوں اور پرندوں میں ہوتا ہے۔ پودوں اور غیر جاندار چیزوں میں جوڑے کا کوئی تصور نہیں تھا۔

بیسویں صدی میں بوٹنی (نباتات) نے ثابت کیا کہ پودوں کے اندر بھی نر اور مادہ اعضاء (Stamen اور Pistil) ہوتے ہیں جن کے ملاپ سے بیج بنتے ہیں۔ پھر کوانٹم فزکس میں نوبل انعام یافتہ سائنسدان پال ڈائریک نے 1928 میں ثابت کیا کہ کائنات کے ہر ذرے کا ایک مخالف اینٹی پارٹیکل (Anti-particle) موجود ہوتا ہے—الیکٹران کے ساتھ پوزیٹران، پروٹان کے ساتھ اینٹی پروٹان، مثبت کے ساتھ منفی چارج۔ مادہ اور ضدِ مادہ کا یہ جوڑا کائنات کی بنیاد ہے۔

اب قرآن مجید کی سورۃ الذاریات، آیت 49 سنیے:
"اور ہر چیز کے ہم نے جوڑے بنائے تاکہ تم نصیحت حاصل کرو۔"
اور سورۃ یٰسین، آیت 36 میں فرمایا:
"پاک ہے وہ ذات جس نے ہر چیز کے جوڑے پیدا کیے، خواہ وہ زمین کی اگائی ہوئی چیزیں ہوں، یا خود ان کے اپنے نفوس ہوں، یا وہ چیزیں جنہیں یہ جانتے بھی نہیں۔"

"اور وہ چیزیں جنہیں یہ جانتے بھی نہیں"—اس جملے نے اس دور کے نامعلوم پارٹیکلز اور قوتوں کا جوڑا ہونے کا راز چودہ سو سال پہلے کھول دیا تھا۔`,
      script_roman: `Pehle log sochte the ke joray sirf insaan aur janwaron ke hote hain. Lekin science ne daryaft kiya ke podon mein bhi male/female reproduction hoti hai, aur physics mein Paul Dirac ne saabit kiya ke har particle ka aik anti-particle hota hai (Matter and Anti-matter).

Quran Majeed ki Surah Adh-Dhariyat mein farmaya: "Aur har cheez ke hum ne joray banaye taake tum sabaq lo."
Aur Surah Ya-Sin mein farmaya: "Pak hai wo zaat jis ne sab joray banaye—zameen ki paidawaar se, khud unke andar se, aur un cheezon se jinhein wo jaante bhi nahi." Subatomic physics ka yeh duality rule Quran ne pehle hi bayan kar diya tha.`,
      script_en: `In antiquity, the concept of male and female pairs was thought to apply only to humans and visible animals.

In modern times, botany established that plants exhibit sexual reproduction requiring male stamens and female pistils. In 1928, Nobel laureate Paul Dirac proved that quantum mechanics requires antimatter: every subatomic particle has an antiparticle partner—protons and antiprotons, electrons and positrons, positive and negative charges.

Now hear Surah Adh-Dhariyat, verse 49: 'And of all things We created two mates (pairs); perhaps you will remember.' And in Surah Ya-Sin, verse 36: 'Exalted is He who created all pairs—from what the earth grows, and from themselves, and from that which they do not know.' The phrase 'and from that which they do not know' elegantly foreshadowed botanical pollination and subatomic antimatter.`
    },
    {
      id: "aquatic-origin-of-life",
      title: {
        en: "Aquatic Origin of All Life & Cellular Water Matrix",
        ur: "پانی سے تمام جانداروں کی تخلیق اور خلیاتی پروٹوپلازم"
      },
      category: "biology",
      estimatedDuration: "2 min 30 sec",
      audioHook: "اگر آپ ایک خلیے کا معائنہ کریں، تو آپ کو معلوم ہوگا کہ زندگی کا بنیادی مادہ کس ایک چیز پر ٹکا ہوا ہے؟",
      keyAyah: "وَجَعَلْنَا مِنَ الْمَاءِ كُلَّ شَيْءٍ حَيٍّ ۖ أَفَلَا يُؤْمِنُونَ (الأنبیاء: 30)",
      scientificFact: "Cellular protoplasm and cytoplasm are composed of 70-85% water; evolutionary biology traces all terrestrial life to aquatic prebiotic origins.",
      script_ur: `جب انسان کسی خوردبین سے زندگی کی سب سے چھوٹی اکائی یعنی خلیے (Cell) کو دیکھتا ہے، تو اسے پتہ چلتا ہے کہ خلیے کے اندر موجود تمام کیمیائی عمل صرف ایک چیز کی بدولت ممکن ہیں، اور وہ ہے پانی۔

سائنس بتاتی ہے کہ کسی بھی جاندار کا پروٹوپلازم 70 سے 85 فیصد خالص پانی پر مشتمل ہوتا ہے۔ اگر خلیے سے پانی نکال دیا جائے تو زندگی کا نظام سیکنڈوں میں ختم ہو جاتا ہے۔ مزید یہ کہ جدید بائیولوجی اس بات پر متفق ہے کہ زمین پر زندگی کی ابتدا سب سے پہلے سمندروں کے پانی ہی میں ہوئی۔

اب ذرا سوچیں، ساتویں صدی کے عربستان کے تپتے ہوئے صحرا میں، جہاں پانی کا ایک ایک قطرہ سونے سے زیادہ قیمتی تھا، وہاں قرآن نے ایک عالمگیر سائنسی حقیقت کا اعلان کیا:
"وَجَعَلْنَا مِنَ الْمَاءِ كُلَّ شَيْءٍ حَيٍّ — اور ہم نے پانی سے ہر جاندار چیز کو پیدا کیا۔" (سورۃ الانبیاء: 30)

یہ کوئی شاعرانہ مبالغہ نہیں، بلکہ بائیولوجی کا وہ بنیادی قانون ہے جس کے بغیر کائنات میں زندگی کا وجود ممکن نہیں۔`,
      script_roman: `Cellular biology batati hai ke cell ka basic living substance yaani Protoplasm 70 se 85 percent paani par mushtamil hota hai. Paani ke baghair biochemistry collapse ho jaati hai.

Arab ke tapte hue registan mein jahan paani nayaab tha, Quran Majeed ki Surah Al-Anbiya ne elaan kiya: "Wa ja'alnaa minal-maa'i kulla shay'in hayy — Aur hum ne paani se har zinda cheez ko banaya." Yeh aayat modern cellular biology ka certified foundation stone hai.`,
      script_en: `Under a microscope, the fundamental matrix of life is the cell, and the essence of the cell is protoplasm. Protoplasm is roughly 70 to 85 percent water. Deprived of water, metabolic enzymes crystallize, membranes fail, and life ceases instantly. Furthermore, evolutionary biologists agree that life originated in primordial aquatic environments.

In the blistering deserts of 7th-century Arabia, where water was scarce and treasured, Surah Al-Anbiya, verse 30 proclaimed an unequivocal biological axiom: 'And We made from water every living thing. Then will they not believe?' A foundational truth of cellular chemistry uttered over fourteen centuries ago.`
    },
    {
      id: "plague-quarantine",
      title: {
        en: "Epidemic Containment & Quarantine Principles",
        ur: "وبائی امراض اور قرنطینہ کے احتیاطی اصول"
      },
      category: "medicine",
      estimatedDuration: "2 min 30 sec",
      audioHook: "جب پوری دنیا کوویڈ کی وبا میں قرنطینہ ہوئی، تو کیا آپ جانتے ہیں کہ یہ اصول سب سے پہلے کس نے سکھایا تھا؟",
      keyAyah: "حدیثِ نبوی ﷺ: إِذَا سَمِعْتُمْ بِالطَّاعُونِ بِأَرْضٍ فَلاَ تَدْخُلُوهَا، وَإِذَا وَقَعَ بِأَرْضٍ وَأَنْتُمْ بِهَا فَلاَ تَخْرُجُوا مِنْهَا (صحیح بخاری)",
      scientificFact: "Infectious disease isolation and cordon sanitaire prevent pathogen transmission across human populations.",
      script_ur: `جب چند سال پہلے دنیا میں کورونا وائرس کی وبا پھیلی، تو تمام ممالک نے لاک ڈاؤن، سفر پر پابندی اور قرنطینہ (Quarantine) کے قوانین نافذ کیے۔ ماہرین نے کہا کہ وائرس کے پھیلاؤ کو روکنے کا یہی واحد سائنسی طریقہ ہے۔

لیکن طب کی تاریخ گواہ ہے کہ جب قرونِ وسطیٰ میں یورپ طاعون کے ہاتھوں تباہ ہو رہا تھا، لوگ شہر چھوڑ کر بھاگتے تھے جس سے وبا دوسرے شہروں میں پھیل جاتی تھی۔

اس وقت سے آٹھ سو سال پہلے، نبی کریم ﷺ نے قرنطینہ کا وہ سنہری اصول بیان فرمایا جو آج کی عالمی ادارہ صحت (WHO) کا بنیادی قانون ہے۔ صحیح بخاری کی حدیث ہے:
"جب تم کسی علاقے میں طاعون (وبائی مرض) کے بارے میں سنو تو وہاں مت جاؤ، اور اگر تمہارے اپنے علاقے میں وبا پھوٹ پڑے تو وہاں سے بھاگ کر مت نکلو۔"

یہ نہ صرف وبائی امراض کی منتقلی کو روکنے کی اعلیٰ ترین حکمتِ عملی ہے بلکہ انسانیت کی حفاظت کا لازوال نبوی سبق ہے۔`,
      script_roman: `Pandemic epidemiology ka sab se bunyadi asool isolation aur quarantine hai taake virus phailne se ruk sakay.

1400 saal pehle Sahih Bukhari ki mashhoor hadees mein Nabi Kareem ﷺ ne farmaya: "Jab kisi ilaqay mein waba (ta'oon) phoot pare toh wahan mat jao, aur agar tumhare ilaqay mein phoot pare toh wahan se bhaag kar mat niklo." Yeh quarantine ka golden rule aaj modern medical epidemiology ka bunyadi sotoon hai.`,
      script_en: `During global epidemics, public health authorities rely on quarantine, travel restrictions, and isolation to suppress pathogen reproduction rates.

In medieval Europe, when the Black Death struck, frightened populations fled stricken towns, unwittingly spreading contagion into uninfected provinces.

Yet in the 7th century, Prophet Muhammad (peace be upon him) laid down the cardinal rule of quarantine: 'If you hear of a plague in a land, do not enter it; and if it breaks out in a land while you are in it, do not flee from it' (Sahih al-Bukhari). This containment protocol remains the foundational pillar of modern infectious disease epidemiology.`
    },
    {
      id: "maarib-dam-saba",
      title: {
        en: "The Great Dam of Ma'rib & Sabaean Civil Engineering",
        ur: "سدِ مأرب، قومِ سبا اور قدیم ہائیڈرولک انجینئرنگ"
      },
      category: "archaeology",
      estimatedDuration: "2 min 40 sec",
      audioHook: "ایک ایسا عظیم الشان بند جس نے ریگستان کو جنت بنا دیا، مگر اس کے ٹوٹنے سے ایک پوری تہذیب تاریخ کے صفحے سے مٹ گئی!",
      keyAyah: "لَقَدْ كَانَ لِسَبَإٍ فِي مَسْكَنِهِمْ آيَةٌ ۖ جَنَّتَانِ عَن يَمِينٍ وَشِمَالٍ... فَأَرْسَلْنَا عَلَيْهِمْ سَيْلَ الْعَرِمِ (سبأ: 15-16)",
      scientificFact: "Hydraulic archaeological excavation of the Great Dam of Ma'rib in Yemen confirms the sudden breach (Sayl al-Arim) around 570 CE.",
      script_ur: `یمن کے تاریخی شہر مأرب میں ہزاروں سال پہلے قومِ سبا نے ایک ایسا زبردست ڈیم بنایا تھا جو قدیم دنیا کی ہائیڈرولک انجینئرنگ کا شاہکار تھا۔ پہاڑوں سے آنے والے سیلابی پانی کو روک کر انہوں نے نہروں کا جال بچھایا جس سے وادی کے دونوں طرف سرسبز باغات اور خوشحالی کے نخلستان لہلہا اٹھے۔

لیکن جب قوم نے سرکشی کی اور ناشکری کی، تو وہ بند ٹوٹ گیا اور ایک تباہ کن سیلاب نے ان کے خوبصورت باغات کو تباہ کر کے صحرا میں بدل دیا۔

قرآن مجید کی سورۃ سبا میں اس کا نقشہ کھینچا گیا:
"قومِ سبا کے لیے ان کے اپنے وطن میں ایک نشانی تھی: دائیں اور بائیں دو باغ... پھر انہوں نے منہ موڑا تو ہم نے ان پر بند توڑنے والا خوفناک سیلاب (سَيْلَ الْعَرِمِ) بھیج دیا اور ان کے باغات کو کڑوے پھلوں والی جھاڑیوں سے بدل دیا۔"

بیسویں صدی میں جب جرمن اور برطانوی ماہرینِ آثارِ قدیمہ نے مأرب کے کھنڈرات کی کھدائی کی، تو انہوں نے 16 میٹر اونچی سنگی دیواریں اور سلائس گیٹس دریافت کیے، اور تصدیق کی کہ چھٹی صدی عیسوی میں ڈیم کے اچانک ٹوٹنے سے وہاں ایک تاریخی سیلاب آیا تھا۔ قرآن کی بیان کردہ تاریخ کا ایک ایک لفظ زمین کے نیچے سے سچ ثابت ہوا۔`,
      script_roman: `Yemen ke shehar Ma'rib mein Qawm-e-Saba ne aik azeem tareen dam banaya tha jis se wadi ke dono taraf sarsabz baagh ugte the.

Quran Majeed ki Surah Saba mein farmaya ke unke liye daayen aur baayen do baagh the, phir unhon ne na-shukri ki toh Allah ne un par 'Sayl al-Arim' yaani band torrne wala sailaab bheja jis ne sab tabah kar diya.

20th century mein archaeologists ne Ma'rib Dam ke azeem khandarath daryaft kiye aur engineering sediment se confirm kiya ke dam ke phatne se wahan azeem tareen sailaab aaya tha.`,
      script_en: `In southern Arabia (modern Yemen), the Kingdom of Sheba constructed the Great Dam of Ma'rib—an engineering marvel of antiquity. With towering sluices measuring 16 meters in height, it diverted flash floods into dual irrigation canals, transforming an arid desert into lush twin agricultural sanctuaries.

Surah Saba, verses 15-16 describes this: 'There was for Sheba in their dwelling place a sign: two gardens on the right and on the left... But they turned away, so We sent upon them the flood of the dam (sayl al-'arim).'

In the 20th century, archaeological excavations by European and Arab teams uncovered the limestone sluice gates and sediment beds at Ma'rib, validating the monumental scale of the dam and its catastrophic breach in the 6th century CE, exactly as recorded in the Quran.`
    },
    {
      id: "roman-byzantine-victory",
      title: {
        en: "Byzantine-Sasanian Conflict & Prophetic Foretelling",
        ur: "رومی ساسانی جنگ اور قرآنی تاریخی پیشین گوئی"
      },
      category: "history",
      estimatedDuration: "2 min 50 sec",
      audioHook: "ایک ایسی جنگ جس میں ایک سپر پاور کا نام و نشان مٹنے کے قریب تھا، اور اس وقت قرآن نے پیشین گوئی کی کہ وہ چند ہی سالوں میں دوبارہ جیت جائے گی!",
      keyAyah: "غُلِبَتِ الرُّومُ * فِي أَدْنَى الْأَرْضِ وَهُم مِّن بَعْدِ غَلَبِهِمْ سَيَغْلِبُونَ * فِي بِضْعِ سِنِينَ (الروم: 2-4)",
      scientificFact: "Historical reversal of the Byzantine-Sasanian War of 602-628 CE; Dead Sea basin geography marks the lowest dry land elevation on Earth (-430m).",
      script_ur: `سن 614 عیسوی میں، دنیا کی دو بڑی سپر پاورز یعنی بازنطینی روم اور ساسانی ایران کے درمیان خونریز جنگ جاری تھی۔ ایرانیوں نے رومیوں کو پے در پے بدترین شکستیں دیں۔ دمشق اور یروشلم پر قبضہ کر لیا، عیسائیوں کے مقدس ترین صلیب کو اٹھا کر لے گئے اور رومی سلطنت تباہی کے دہانے پر پہنچ گئی۔ مکہ کے مشرکین مسلمانوں کو طعنہ دیتے تھے کہ رومی اہل کتاب ہار گئے اور ہمارے مجوسی بھائی جیت گئے۔

ایسے وقت میں، جب کوئی عسکری ماہر رومیوں کی واپسی کا تصور بھی نہیں کر سکتا تھا، قرآن نے سورۃ الروم میں ایک چیلنجنگ پیشین گوئی کی:
"رومی مغلوب ہو گئے ہیں، قریب ترین اور پست ترین زمین میں (أَدْنَى الْأَرْضِ)، لیکن وہ اپنی اس شکست کے بعد چند ہی سالوں (تین سے نو سال) میں غالب آ جائیں گے۔"

تاریخ شاہد ہے کہ ٹھیک نو سال بعد رومی شہنشاہ ہرقل نے وہ حیران کن جوابی حملہ کیا جس نے ایرانیوں کے تخت الٹ دیے اور رومی دوبارہ غالب آ گئے۔ اور اس سے بھی بڑی سائنسی بات یہ کہ جہاں یہ جنگ لڑی گئی تھی، وہ بحیرہ مردار (Dead Sea) کا علاقہ ہے جو روئے زمین کا سب سے نچلا مقام (-430 میٹر) ہے، اور عربی لفظ 'ادنیٰ الارض' کے معنی 'قریب ترین' کے ساتھ ساتھ 'سب سے پست ترین زمین' کے بھی ہیں!`,
      script_roman: `614 CE mein Sasani Persian Empire ne Byzantine Roman Empire ko bad-tareen shikast di. Jerusalem qabze mein chala gaya aur Rome tabah ho gaya.

Uss waqt Quran Majeed ne Surah Ar-Rum mein azeem paishangoi ki: "Ghulibati-r-Room, fee adnal-ard, wa hum min ba'di ghalabihim sayaghliboon, fee bid'i sineen — Roomi haar gaye hain sab se past zameen par, lekin wo apni is haar ke baad chand saalon (3 se 9 saal) mein dobara jeet jayenge."

Theek 9 saal baad Byzantine Emperor Heraclius ne hairan-kun fatah haasil ki. Aur Dead Sea basin jahan yeh jung hui, wo dry land par dunya ka lowest elevation point (-430m) hai!`,
      script_en: `In 614 CE, during the climactic Byzantine-Sasanian War, Persian forces decimated Byzantine armies, sacking Antioch, Damascus, and Jerusalem. The Roman Empire was fractured, bankrupt, and on the verge of total collapse. 

At that historical nadir, Surah Ar-Rum, verses 2-4 made an audaciously testable prediction: 'The Romans have been defeated in the lowest land (adnā al-arḍ), but they, after their defeat, will overcome within three to nine years (biḍ'i sinīn).'

Against all military odds, Emperor Heraclius launched an audacious counteroffensive, crushing Persian forces by 627 CE. Furthermore, 'adnā al-arḍ' carries a dual geographic meaning: 'the nearest land' and 'the lowest land.' The decisive battlefront lay near the Dead Sea Basin—which modern satellite topographical data confirms as the lowest dry land elevation on Earth, over 430 meters below sea level.`
    },
    {
      id: "stars-celestial-navigation",
      title: {
        en: "Stellar Positions & Celestial Navigation",
        ur: "ستاروں کے مقامات اور فلکی جہاز رانی (رہنمائی)"
      },
      category: "astronomy",
      estimatedDuration: "2 min 25 sec",
      audioHook: "جب رات کے سناٹے میں سمندر اور صحرا کے تمام راستے گم ہو جائیں، تو آسمان کے ستارے قطب نما کیسے بنتے ہیں؟",
      keyAyah: "وَهُوَ الَّذِي جَعَلَ لَكُمُ النُّجُومَ لِتَهْتَدُوا بِهَا فِي ظُلُمَاتِ الْبَرِّ وَالْبَحْرِ (الأنعام: 97) اور وَبِالنَّجْمِ هُمْ يَهْتَدُونَ (النحل: 16)",
      scientificFact: "Celestial navigation relies on the fixed geometric coordinates of Polaris and celestial constellations for azimuth and latitude calculation.",
      script_ur: `جی پی ایس اور ڈیجیٹل کمپاس کی ایجاد سے پہلے کا زمانہ سوچیے۔ اگر کوئی مسافر رات کے وقت کسی بے آب و گیاہ صحرا میں یا گہرے سمندر کے بیچ میں کھڑا ہو، جہاں دور دور تک کوئی نشان نہ ہو، تو وہ اپنی منزل کا راستہ کیسے تلاش کرتا تھا؟

خدا کی قدرت دیکھیے کہ آسمان پر چمکتے ہوئے ستارے صرف خوبصورتی کے لیے نہیں ہیں، بلکہ کائنات کا ایک ناقابلِ خطا جی پی ایس ہیں۔ کتب تارا (Polaris) ہمیشہ شمال کی طرف اشارہ کرتا ہے اور دیگر جھرمٹ رات کے وقت گھڑی اور سمت نما کا کام کرتے ہیں۔

قرآن مجید کی سورۃ الانعام، آیت 97 میں فرمایا گیا:
"اور وہی ہے جس نے تمہارے لیے ستارے بنائے تاکہ تم خشکی اور تری کے اندھیروں میں ان سے راستہ معلوم کر سکو۔"
اور سورۃ النحل میں مختصر اور جامع الفاظ فرمائے:
"وَبِالنَّجْمِ هُمْ يَهْتَدُونَ — اور ستاروں کے ذریعے وہ رہنمائی پاتے ہیں۔"

ستاروں کے اس حسابی نظام نے صدیوں تک جہاز رانوں اور کاروانوں کو گم ہونے سے بچایا۔`,
      script_roman: `GPS se pehle musafir sehraon aur samandaron mein rasta kaise dhoondte the? Qutub Taara (Polaris) aur constellations ke zariye, jo aasmaan par fixed coordinates ki tarah kaam karte hain.

Quran Majeed ki Surah Al-An'am mein farmaya: "Aur wohi hai jis ne tumhare liye sitare banaye taake tum khushki aur samandar ke andheron mein un se rasta talaash kar sako." Aur Surah An-Nahl mein farmaya: "Aur sitaron se wo rehnumai paate hain." Qudrat ka yeh azeem celestial navigation system insanon ki hamesha hifazat karta aaya hai.`,
      script_en: `Before GPS satellites and gyroscopic compasses, how did merchant caravans navigate featureless deserts and mariners traverse trackless oceans without perishing?

They looked upward. The celestial sphere operates on immutable geometric laws. The North Star (Polaris) accurately indicates true north, while constellations serve as an eternal celestial sextant for latitude determination.

Surah Al-An'am, verse 97 states: 'And it is He who has placed for you the stars that you may be guided by them through the darknesses of the land and sea.' And Surah An-Nahl, verse 16: 'And by the stars they are guided.' Celestial mechanics designed with navigational precision for human exploration.`
    },
    {
      id: "plants-seeds-germination",
      title: {
        en: "Seed Germination & Photosynthetic Chlorophyll",
        ur: "بیج کا شگاف، روئیدگی اور کلوروفل (سبز مادہ)"
      },
      category: "botany",
      estimatedDuration: "2 min 30 sec",
      audioHook: "ایک سوکھا ہوا بے جان بیج جب مٹی میں دبتا ہے، تو اچانک اس کی سخت کھال کو چیر کر ہری بھری زندگی کیسے باہر نکلتی ہے؟",
      keyAyah: "إِنَّ اللَّهَ فَالِقُ الْحَبِّ وَالنَّوَىٰ ۖ يُخْرِجُ الْحَيَّ مِنَ الْمَيِّتِ (الأنعام: 95) اور فَأَخْرَجْنَا مِنْهُ خَضِرًا (الأنعام: 99)",
      scientificFact: "Seed imbibition breaks the dormant testa (seed coat) through turgor pressure; chloroplasts synthesize chlorophyll (khadir) to drive photosynthesis.",
      script_ur: `ایک بیج برسوں تک خشک اور بے جان پڑا رہ سکتا ہے۔ لیکن جیسے ہی بارش کا پانی اس پر پڑتا ہے، اس کے اندر خلیاتی انزائم جاگ اٹھتے ہیں، پانی کے دباؤ سے اس کا سخت بیرونی خول شق ہو جاتا ہے، اور نیچے کی طرف جڑیں اور اوپر کی طرف نازک سبز کونپلیں پھوٹ پڑتی ہیں۔

سائنس بتاتی ہے کہ پودے کے پتوں میں ایک خاص سبز مادہ ہوتا ہے جسے کلوروفل (Chlorophyll) کہتے ہیں۔ یہی مادہ سورج کی روشنی، کاربن ڈائی آکسائیڈ اور پانی کو جذب کر کے پوری کائنات کے لیے خوراک اور آکسیجن بناتا ہے۔

قرآن مجید کی سورۃ الانعام، آیت 95 کے الفاظ سنیے:
"بے شک اللہ ہی دانے اور گٹھلی کو پھاڑنے والا ہے (فَالِقُ الْحَبِّ وَالنَّوَىٰ)، وہ مردہ سے زندہ کو نکالتا ہے۔"
اور آیت 99 میں فرمایا:
"پھر ہم نے اس سے ایک سبز مادہ (خَضِرًا) نکالا جس سے ہم تہ در تہ دانے پیدا کرتے ہیں۔"

عربی زبان میں 'خضر' عین اس سبز مادے (Chlorophyll) کی نشاندہی کرتا ہے جو پودوں کی خوراک سازی کی فیکٹری ہے۔`,
      script_roman: `Aik be-jaan beej matti mein ja kar paani ke dabao se split hota hai aur us mein se sabz kounpal phoot padti hai. Botany batati hai ke Chlorophyll wo sabz mada hai jo sooraj ki dhoop se ghiza banata hai.

Quran Majeed ki Surah Al-An'am mein farmaya: "Innal-laha faaliqul-habbi wan-nawa — Beshak Allah daane aur guthli ko phaarrne wala hai." Aur farmaya ke hum ne us se sabz mada (Khadiran) nikala jis se daane paida hote hain. Seed germination aur photosynthesis ka kitna khoobsurat bayan hai.`,
      script_en: `A dormant seed can lie dry for years appearing utterly lifeless. When exposed to moisture, water imbibition exerts hydrostatic turgor pressure, rupturing the tough seed coat (testa). The embryonic radicle pushes downward while photosynthetic shoots ascend.

Plant physiology identifies chlorophyll—the green pigment residing within chloroplasts—as the molecular engine converting sunlight into carbohydrates.

Surah Al-An'am, verse 95 declares: 'Indeed, Allah is the splitter of the grain and the date seed (fāliq al-ḥabb wa-l-nawā). He brings the living out of the dead.' And verse 99: 'And from it We produce green material (khadirā) from which We bring forth grain clustered thick.' The term 'khadir' directly corresponds to the photosynthetic green substance driving all botanical life.`
    },
    {
      id: "auditory-before-visual-development",
      title: {
        en: "Sensory Maturation: Auditory Precedence & Vision",
        ur: "حسی نشوونما: سماعت کی تقدیم اور بصارت کا ارتقاء"
      },
      category: "embryology",
      estimatedDuration: "2 min 25 sec",
      audioHook: "کیا آپ نے کبھی غور کیا کہ ماں کے پیٹ میں بچے کی سننے کی حس پہلے کام کرتی ہے یا دیکھنے کی؟",
      keyAyah: "وَجَعَلَ لَكُمُ السَّمْعَ وَالْأَبْصَارَ وَالْأَفْئِدَةَ ۚ قَلِيلًا مَّا تَشْكُرُونَ (السجدة: 9)",
      scientificFact: "The inner ear cochlea and auditory cortex function by 22-24 gestational weeks; retinal and visual cortical processing matures months after birth.",
      script_ur: `قرآن مجید میں جہاں کہیں بھی انسان کے حواسِ خمسہ کا ذکر آیا ہے، وہاں ہمیشہ ایک خاص ترتیب ملتی ہے: پہلے سننے کی طاقت (السَّمْع)، پھر دیکھنے کی طاقت (الأَبْصَار)، اور اس کے بعد سوچنے اور سمجھنے کی طاقت (الأَفْئِدَة)۔

کیا یہ محض ایک اتفاق ہے؟ جدید میڈیکل سائنس اور فیٹل ایمبریولوجی بتاتی ہے کہ ہرگز نہیں!

ماں کے رحم میں بچے کا اندرونی کان اور سننے کا نظام حمل کے بائیسویں سے چوبیسویں ہفتے تک مکمل طور پر کام کرنا شروع کر دیتا ہے۔ جنین اپنی ماں کے دل کی دھڑکن اور باہر کی آوازیں سنتا ہے۔ جبکہ دیکھنے کی صلاحیت یعنی بصارت کا نظام پیدائش کے وقت بھی مکمل نہیں ہوتا، بلکہ بچہ دنیا میں آنے کے بعد دھندلا دیکھتا ہے اور مہینوں بعد اس کی نظر مکمل ہوتی ہے۔

قرآن نے حواس کی جس ترتیب کو چودہ سو سال پہلے ترجیح دی، جدید ایمبریولوجی نے اسے حسی نشوونما کی اصل میڈیکل ٹائم لائن ثابت کر دیا۔`,
      script_roman: `Quran Majeed mein jahan bhi dekhne aur sunne ka zikr aata hai, hamesha pehle Kaan (Al-Sam') aur baad mein Aankh (Al-Absar) ka zikr aata hai.

Modern fetal embryology batati hai ke maang ke pait mein bacha 24 weeks par sunna shuru kar deta hai, jabke dekhne ki salahiyat paidaish ke baad develop hoti hai. Quran ki yeh sequence biological maturation timeline ke bilkul mutabiq hai.`,
      script_en: `Throughout the Quran, human sensory faculties are consistently mentioned in a rigorous sequence: hearing (as-sam'), followed by sight (al-abṣār), and finally higher cognitive emotion (al-af'idah).

Is this sequence arbitrary? Fetal embryology confirms that it reflects chronological developmental reality. The human auditory system matures early: the cochlea and inner ear are fully functional by the 24th gestational week, allowing the fetus to perceive maternal speech.

In contrast, retinal photoreceptors and the visual cortex remain functionally dormant until birth and require months of post-natal light stimulation to mature. The Quranic sensory sequence mirrors biological development flawlessly.`
    },
    {
      id: "sleep-rest-circadian",
      title: {
        en: "Physiology of Sleep: Rest, Renewal & Circadian Restoration",
        ur: "نیند کی فزیالوجی: سکون، دماغی صفائی اور سرکاڈین بحالی"
      },
      category: "medicine",
      estimatedDuration: "2 min 30 sec",
      audioHook: "نیند کے دوران ہمارے دماغ کے اندر صفائی کا وہ کون سا پراسرار عمل چلتا ہے جس کے بغیر انسان پاگل ہو سکتا ہے؟",
      keyAyah: "وَجَعَلْنَا نَوْمَكُمْ سُبَاتًا (النبأ: 9) اور وَجَعَلَ اللَّيْلَ سَكَنًا (الأنعام: 96)",
      scientificFact: "Sleep activates the glymphatic system to purge toxic beta-amyloid metabolites; the circadian melatonin rhythm restores homeostasis.",
      script_ur: `صدیوں تک انسان یہی سمجھتا رہا کہ نیند بس ایک بے ہوشی کی حالت ہے جس میں جسم ٹھنڈا پڑ جاتا ہے۔ لیکن نیورو سائنس نے حال ہی میں ایک شاندار دریافت کی جسے گلائمفیٹک سسٹم (Glymphatic System) کہا جاتا ہے۔

جب ہم گہری نیند میں سوتے ہیں، تو ہمارے دماغ کے خلیے تھوڑے سکڑ جاتے ہیں اور دماغ کے اندر خاص مائع تیزی سے بہتا ہے، جو دن بھر کے زہریلے مادوں اور پروٹینز کو دھو کر باہر نکال دیتا ہے۔ نیند صرف آرام نہیں بلکہ پٹھوں کا انجماد روکنے، دل کی دھڑکن کو متوازن کرنے اور اعصابی بحالی کا الٰہی نظام ہے۔

قرآن مجید کی سورۃ النبأ، آیت 9 میں ایک جامع لفظ استعمال ہوا:
"وَجَعَلْنَا نَوْمَكُمْ سُبَاتًا — اور ہم نے تمہاری نیند کو سبات (راحت اور قوت کی بحالی) بنایا۔"

عربی زبان میں لفظ 'سبات' کے معنی حرکت کو منقطع کر کے جسم کو دوبارہ تازہ دم اور چاق و چوبند کرنے کے ہیں۔ رات کا اندھیرا انسان کے سرکاڈین ردھم اور میلاٹونن ہارمون کے لیے وہ پرسکون لباس ہے جس کا ذکر قرآن نے چودہ سو سال پہلے کیا۔`,
      script_roman: `Neuroscience ne daryaft kiya ke neend ke dauran brain ka 'Glymphatic System' active hota hai jo zehreli proteins ko dho kar saaf karta hai.

Quran Majeed ki Surah An-Naba mein farmaya: "Wa ja'alnaa nawmakum subaata — Aur hum ne tumhari neend ko Subaat (sukoon aur restoration) banaya." 'Subaat' ka matlab hai thakan door karna aur taazgi lautana. Raat ka andhera aur neend hamare biological rhythm ka azeem tohfa hai.`,
      script_en: `Why do humans spend one-third of their lives asleep? For centuries, sleep was regarded as passive unconsciousness. 

In recent years, neuroscientists discovered the 'glymphatic system'—a specialized waste clearance mechanism that activates during deep sleep, flushing toxic metabolic byproducts like beta-amyloid from the brain. Sleep restores metabolic homeostasis, regulates circadian melatonin levels, and allows muscular repair.

Surah An-Naba, verse 9 captures this restorative purpose in a single word: 'And We made your sleep a subātā.' Derived from the root s-b-t, 'subāt' signifies the cessation of activity for revitalization and restoration. A physiologically profound description of sleep's restorative architecture.`
    },
    {
      id: "miswak-oral-hygiene",
      title: {
        en: "Miswak (Salvadora persica) & Oral Health Science",
        ur: "مسواک (پیلو کا درخت) اور دانتوں کے حفظانِ صحت کی سائنس"
      },
      category: "medicine",
      estimatedDuration: "2 min 25 sec",
      audioHook: "ایک چھوٹی سی لکڑی کی ٹہنی جس میں جدید ٹوتھ پیسٹ سے بھی زیادہ طاقتور قدرتی اجزاء چھپے ہیں!",
      keyAyah: "حدیثِ نبوی ﷺ: السِّوَاكُ مَطْهَرَةٌ لِلْفَمِ مَرْضَاةٌ لِلرَّبِّ (سنن النسائی)",
      scientificFact: "Salvadora persica contains natural fluoride, silica micro-abrasives, salvadorine alkaloids, and tannins that inhibit Streptococcus mutans and periodontal plaque.",
      script_ur: `چودہ سو سال پہلے جب نہ تو نائیلون کے ٹوتھ برش بنے تھے اور نہ ہی جدید فلورائیڈ والے ٹوتھ پیسٹ، اس دور میں نبی کریم ﷺ نے ہر وضو اور ہر نماز سے پہلے دانتوں کو مسواک سے صاف کرنے پر اس قدر زور دیا کہ فرمایا: "اگر میری امت پر دشوار نہ ہوتا تو میں ہر نماز کے وقت مسواک کا حکم دیتا۔"

آج ورلڈ ہیلتھ آرگنائزیشن (WHO) اور ڈینٹل ایسوسی ایشنز نے پیلو کے درخت (Salvadora persica) کی مسواک پر ریسرچ کی تو دنیا حیران رہ گئی۔

سائنس نے ثابت کیا کہ مسواک کے ریشوں میں قدرتی فلورائیڈ ہوتا ہے جو کیویٹی کو روکتا ہے، سلیکا ہوتا ہے جو دانتوں کو چمکاتا ہے، قدرتی ٹیننز اور اینٹی بیکٹیریل مادے ہوتے ہیں جو مسوڑھوں کے انفیکشن اور منہ کی بدبو پیدا کرنے والے جراثیم کا خاتمہ کرتے ہیں۔ نبوی طریقہ صرف ایک روایت نہیں، دانتوں کی صحت کا ایک کامل سائنسی نسخہ ہے۔`,
      script_roman: `Toothbrush aur toothpaste aane se 1400 saal pehle, Nabi Kareem ﷺ ne Miswak (Salvadora persica) par itna zor diya ke farmaya yeh munh ki safai aur Rab ki raza ka zariya hai.

World Health Organization (WHO) ki research ke mutabiq Miswak mein natural fluoride, silica, aur antibacterial alkaloids hote hain jo daanton ke keedon aur masoorrhon ki bemariyon ko khatam karte hain. Yeh sunnat dental hygiene ka behtareen nuskha hai.`,
      script_en: `Centuries before modern synthetic toothbrushes or fluoride toothpastes were developed, Prophet Muhammad (peace be upon him) advocated daily oral hygiene using the Miswak (twigs of the Salvadora persica tree), declaring: 'The Miswak cleanses the mouth and pleases the Lord.'

Contemporary dental research, recognized by the World Health Organization (WHO), reveals that Salvadora persica naturally contains sodium fluoride, silica particles that act as gentle abrasives, sulfur compounds, and tannins. These naturally occurring phytochemicals inhibit Streptococcus mutans, prevent periodontal inflammation, and eliminate oral pathogens.`
    },
    {
      id: "lunar-calendar-twelve-months",
      title: {
        en: "The Lunar Calendar & Twelve Celestial Months",
        ur: "قمری تقویم اور بارہ فلکی مہینے"
      },
      category: "astronomy",
      estimatedDuration: "2 min 25 sec",
      audioHook: "چاند کا بدلتا ہوا روپ اور زمین کا سورج کے گرد چکر... سال میں بارہ مہینے ہی کیوں ہوتے ہیں؟",
      keyAyah: "إِنَّ عِدَّةَ الشُّهُورِ عِندَ اللَّهِ اثْنَا عَشَرَ شَهْرًا فِي كِتَابِ اللَّهِ يَوْمَ خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ (التوبة: 36)",
      scientificFact: "The synodic lunar period (29.53 days) yields approximately 12.37 synodic cycles per tropical solar year, fixing the natural 12-month calendar division.",
      script_ur: `کیا آپ نے کبھی سوچا ہے کہ دنیا کے تمام قدیم و جدید کیلنڈرز میں بارہ مہینے ہی کیوں ہوتے ہیں؟ دس یا پندرہ کیوں نہیں؟

فلکیاتی سائنس (Astronomy) بتاتی ہے کہ چاند جب زمین کے گرد اپنا ایک چکر پورا کرتا ہے تو اسے سائنوڈک مہینہ (Synodic Month) کہتے ہیں جو تقریباً ساڑھے انتیس دن کا ہوتا ہے۔ اور جب زمین سورج کے گرد اپنا 365 دن کا سالانہ چکر کاٹتی ہے، تو اس دوران چاند زمین کے گرد ٹھیک 12 بار چکر مکمل کر چکا ہوتا ہے۔ یہ ایک قدرتی فلکیاتی گھڑی ہے۔

قرآن مجید کی سورۃ التوبہ، آیت 36 میں چودہ سو سال پہلے فرمایا گیا:
"بے شک اللہ کے نزدیک مہینوں کی گنتی بارہ ہے، اللہ کی کتاب میں، اسی دن سے جب اس نے آسمانوں اور زمین کو پیدا کیا۔"

نہ صرف یہ، بلکہ سورۃ البقرہ میں فرمایا کہ نئے چاند کا گھٹنا اور بڑھنا انسانوں کے لیے وقت اور حج کی میقات ہے۔ فلکیاتی مداروں کا یہ ہم آہنگ نظام خالق کی بے عیب منصوبہ بندی کا ثبوت ہے۔`,
      script_roman: `Astronomy batati hai ke chaand zameen ke gird 29.5 din mein chakar lagata hai, aur saal ke 365 dinon mein chaand ke taqreeban 12 chakkar mukammal hote hain.

Quran Majeed ki Surah At-Tawbah mein farmaya gaya: "Inna 'iddatash-shuhoori 'indallāhithnā 'ashara shahran — Beshak Allah ke nazdeek maheeno ki tadad 12 hai, us din se jab us ne aasmaano aur zameen ko banaya." Yeh aasmaani gharrhi kainaat ke aaghaz se hi 12 maheeno par set hai.`,
      script_en: `Why do civilizations across millennia partition the year into twelve months rather than ten or fifteen?

The answer lies in celestial mechanics. A synodic lunar month—from one new crescent to the next—spans roughly 29.53 days. During the 365.24 days it takes Earth to orbit the Sun, exactly twelve complete synodic lunar cycles fit within the solar tropical year.

Surah At-Tawbah, verse 36 states: 'Indeed, the number of months with Allah is twelve months in the register of Allah from the day He created the heavens and the earth.' The lunar phases provide a universal, visible celestial clockwork calibrated since cosmic creation.`
    },
    {
      id: "inheritance-mathematical-fractions",
      title: {
        en: "Inheritance Systems & Mathematical Fractions",
        ur: "قرآنی وراثت اور کسروں (حصص) کا حسابی نظام"
      },
      category: "mathematics",
      estimatedDuration: "2 min 35 sec",
      audioHook: "کیا آپ جانتے ہیں کہ دنیا میں الجبرا اور ریاضی کی عظیم دریافتوں کی بنیاد قرآنی وراثت کے حسابی سوالات پر رکھی گئی تھی؟",
      keyAyah: "يُوصِيكُمُ اللَّهُ فِي أَوْلَادِكُمْ ۖ لِلذَّكَرِ مِثْلُ حَظِّ الْأُنثَيَيْنِ... فَرِيضَةً مِّنَ اللَّهِ (النساء: 11-12)",
      scientificFact: "Quranic inheritance mandates exact unit fractions (1/2, 1/3, 1/4, 1/6, 1/8, 2/3); historical resolution of proportional estate shares inspired Al-Khwarizmi's algebra.",
      script_ur: `جب انسان کی وفات ہوتی ہے، تو اس کے مال کی تقسیم اکثر جھگڑوں اور ناانصافی کا سبب بنتی ہے۔ لیکن اسلام نے سورۃ النساء میں وراثت کی ایسی ریاضیاتی تقسیم پیش کی جس نے دنیا کی قانونی اور حسابی تاریخ بدل دی۔

قرآن نے رشتہ داروں کے حقوق کو قطعی کسروں یعنی یونٹ فریکشنز (Unit Fractions) میں باندھ دیا—نصف (1/2)، تہائی (1/3)، چوتھائی (1/4)، چھٹا حصہ (1/6)، آٹھواں حصہ (1/8) اور دو تہائی (2/3)۔

تاریخ کا ایک زبردست واقعہ یہ ہے کہ نویں صدی کے عظیم مسلم ریاضی دان محمد بن موسیٰ الخوارزمی نے جب دنیا میں پہلی بار الجبرا (Algebra) کی بنیاد رکھی اور اس پر کتاب لکھی، تو اس نے اپنی کتاب کے مقدمے میں لکھا کہ اس کا اصل مقصد قرآن کے بتائے ہوئے وراثت اور وصیت کے پیچیدہ حسابی مسائل کو حل کرنا ہے! قرآنی قوانین نے دنیا کو جدید الجبرا سے روشناس کرایا۔`,
      script_roman: `Quran Majeed ki Surah An-Nisa ne wirasat ke aese exact fractions muqarrar kiye (1/2, 1/3, 1/4, 1/6, 1/8, 2/3) jis ne legal aur mathematical dunya ko hairan kar diya.

Mashhoor Muslim mathematician Al-Khwarizmi ne jab dunya mein pehli baar Algebra ki book likhi, toh us ne likha ke uska maqsad Quranic inheritance ke hisaab ko aasan banana tha. Quran ke mathematical rigor ne dunya ko modern mathematics ka tohfa diya.`,
      script_en: `The legal distribution of an estate often creates discord. The Quran introduced an exact, mathematically balanced fractional framework in Surah An-Nisa (verses 11-12), partitioning rights via precise unit fractions: 1/2, 1/3, 1/4, 1/6, 1/8, and 2/3.

In the 9th century, polymath Muhammad ibn Musa al-Khwarizmi published the foundational treatise on Algebra in Baghdad. In his preface, he explicitly declared that his motivation for formulating algebraic linear and quadratic algorithms was to resolve estate division according to divine Quranic jurisprudence. Mathematical science blossomed directly from Islamic scripture.`
    },
    {
      id: "ecological-balance-mizan",
      title: {
        en: "Cosmic & Ecological Balance (Al-Mizan)",
        ur: "کائناتی اور ماحولیاتی توازن (المیزان)"
      },
      category: "ecology",
      estimatedDuration: "2 min 35 sec",
      audioHook: "اگر جنگل سے صرف بھیڑیے ختم کر دیے جائیں تو ندیاں راستہ کیسے بدل لیتی ہیں؟ کائنات کا وہ توازن جس میں ذرا سی چھیڑ چھاڑ تباہی لا سکتی ہے!",
      keyAyah: "وَالسَّمَاءَ رَفَعَهَا وَوَضَعَ الْمِيزَانَ * أَلَّا تَطْغَوْا فِي الْمِيزَانِ (الرحمن: 7-8)",
      scientificFact: "Ecosystem homeostasis, trophic cascades, and biogeochemical cycles maintain dynamic equilibrium; human perturbation drives ecological collapse.",
      script_ur: `ماحولیاتی سائنس (Ecology) میں ایک اصول سب سے اہم مانا جاتا ہے، جسے ایکولوجیکل بیلنس یا توازن کہتے ہیں۔ زمین پر کاربن کا چکر ہو، بارش کا نظام ہو، یا جنگل کے جانوروں کی خوراک کا سلسلہ—ہر چیز ایک باریک ترین توازن میں جڑی ہوئی ہے۔ اگر انسان اپنی ہوس میں ایک بھی عنصر کو بگاڑ دے تو پوری زنجیر ٹوٹ جاتی ہے اور ماحولیاتی تباہی پھیل جاتی ہے۔

قرآن مجید کی سورۃ الرحمن کی آیات 7 اور 8 میں کائنات کے اس عظیم قانون کو کتنے شاندار انداز میں بیان کیا گیا:
"اور اسی نے آسمان کو بلند کیا اور توازن و میزان (الْمِيزَانَ) قائم کیا۔ تاکہ تم توازن میں حد سے تجاوز نہ کرو۔"

اور سورۃ الحجر میں فرمایا:
"اور ہم نے زمین میں ہر چیز کو ایک نپے تلے توازن (مَوْزُونٍ) کے ساتھ اگایا۔"

قرآن نے چودہ سو سال پہلے انسان کو متنبہ کیا تھا کہ یہ زمین تمہاری جاگیر نہیں بلکہ ایک نازک میزان ہے، اگر تم نے اس میزان کو توڑا تو فساد پھیل جائے گا۔`,
      script_roman: `Ecology ka basic rule hai Homeostasis yaani zameen ka qudrati tawazun. Carbon cycle se le kar food chains tak sab kuch aapas mein balanced hai.

Quran Majeed ki Surah Ar-Rahman mein farmaya: "Was-samaa'a rafa'ahaa wa wada'al-mizaan, allaa tatghaw fil-mizaan — Aur aasmaan ko us ne buland kiya aur Mizan (Tawazun) qaim kiya, taake tum is tawazun mein hadd se aagay na barho." Zameen ke ecological balance ko Quran ne 'Mizan' ka naam diya.`,
      script_en: `Ecological science demonstrates that planetary systems operate in delicate equilibrium—from geochemical carbon cycles to apex predator food webs. Disrupting a single trophic level precipitates systemic ecological degradation.

Surah Ar-Rahman, verses 7-8 articulate this universal cosmic law: 'And the heaven He raised and imposed the balance (al-mīzān), that you not transgress within the balance.' And in Surah Al-Hijr, verse 19: 'And We caused to grow therein of every thing in due balance.' The Quran articulated ecological homeostasis as a divine sacred trust fourteen centuries ago.`
    },
    {
      id: "cumulonimbus-layers-clouds",
      title: {
        en: "Cumulonimbus Clouds, Hail & Lightning Electrification",
        ur: "کمولونمبس بادل، ژالہ باری (اولے) اور بجلی کا کوندنا"
      },
      category: "meteorology",
      estimatedDuration: "2 min 40 sec",
      audioHook: "ہوائی جہاز سے طوفانی بادلوں کو دیکھیں تو وہ برفیلے پہاڑ جیسے کیوں لگتے ہیں، اور اولوں کے اندر سے بجلی کیسے چمکتی ہے؟",
      keyAyah: "أَلَمْ تَرَ أَنَّ اللَّهَ يُزْجِي سَحَابًا ثُمَّ يُؤَلِّفُ بَيْنَهُ ثُمَّ يَجْعَلُهُ رُكَامًا... وَيُنَزِّلُ مِنَ السَّمَاءِ مِن جِبَالٍ فِيهَا مِن بَرَدٍ (النور: 43)",
      scientificFact: "Updrafts coalesce cumulus clouds into vertical cumulonimbus towers resembling mountains up to 12km high; graupel collisions generate electrostatic lightning discharge.",
      script_ur: `ریڈار میٹرولوجی اور ہوائی جہازوں کے ذریعے جب طوفانی بادلوں کا مطالعہ کیا گیا، تو ماہرینِ موسمیات نے بادل بننے کا ایک حیرت انگیز مرحلہ دریافت کیا۔

سب سے پہلے ہوائیں چھوٹے چھوٹے بادلوں کو ہانک کر ایک دوسرے کے قریب لاتی ہیں، پھر وہ آپس میں جڑ جاتے ہیں، اور پھر نیچے سے اٹھنے والی شدید گرم ہوائیں (Updrafts) ان بادلوں کو اوپر کی طرف تہہ در تہہ پہاڑ کی طرح کھڑا کر دیتی ہیں۔ یہ بادل جنہیں کمولونمبس (Cumulonimbus) کہا جاتا ہے، آسمان میں 12 کلو میٹر اونچے پہاڑوں کی طرح نظر آتے ہیں۔ ان کے اندر منفی درجہ حرارت پر اولے (Hail) بنتے ہیں، اور جب اولے اور برف کے ذرات آپس میں رگڑ کھاتے ہیں تو لاکھوں وولٹ کی بجلی چمکتی ہے جو آنکھوں کو خیرہ کر دیتی ہے۔

اب سورۃ النور کی آیت 43 کا لفظ لفظ دیکھیے:
"کیا تم نے نہیں دیکھا کہ اللہ بادلوں کو چلاتا ہے (يُزْجِي)، پھر انہیں آپس میں جوڑتا ہے (يُؤَلِّفُ بَيْنَهُ)، پھر انہیں تہہ در تہہ پہاڑ جیسا ڈھیر بنا دیتا ہے (رُكَامًا)... اور وہ آسمان سے ان بادلوں میں سے جو پہاڑوں جیسے ہیں، اولے برساتا ہے، پھر اس کی بجلی کی چمک ایسی ہوتی ہے کہ آنکھوں کی بینائی اچک لے جائے!"

بادلوں کا چلنا، جڑنا، پہاڑ بننا، اولے برسنا اور بجلی کا کوندنا—میٹرولوجی کا یہ مکمل عمل قرآن نے ایک ہی آیت میں کھول کر رکھ دیا۔`,
      script_roman: `Meteorology batati hai ke toofani badal (Cumulonimbus) pehle hawa se ikhattay hote hain, phir aapas mein jurrte hain, aur phir vertical paharon ki tarah 12 kilometers tak oopar uthte hain. Un pahar numa badalon se oley (hail) girtay hain aur unki takkar se bijli (lightning) paida hoti hai.

Quran Majeed ki Surah An-Nur aayat 43 mein yeh sequential stages lafz ba lafz bayan hain: Badalon ko chalana, unhein jorna, rukaaman yaani dher banana, paharon jaise badalon se oley barsana aur blinding lightning ka chamakna. Yeh meteorological accuracy dil ko daang kar deti hai.`,
      script_en: `Modern radar meteorology explains how severe convective storm clouds form: atmospheric updrafts gently push cumulus clouds together; they coalesce and stack vertically into immense cumulonimbus anvil towers reaching twelve kilometers into the troposphere—resembling jagged mountain ranges. Inside these freezing summits, supercooled water forms hail (graupel), whose collisions generate massive electrostatic charges, discharging as blinding lightning.

Surah An-Nur, verse 43 chronicles these sequential stages with immaculate precision: 'Do you not see that Allah drives clouds? Then He brings them together; then He makes them into a heap... and He sends down from the sky mountains [of clouds] within which is hail, and its flash of lightning almost takes away the sight.' An astonishing eyewitness account of cloud physics centuries before aerial flight.`
    }
  ]
};

// Write to src/data/topic-audio-scripts.json
const targetPath = path.join(__dirname, '..', 'src', 'data', 'topic-audio-scripts.json');
fs.writeFileSync(targetPath, JSON.stringify(audioNarrations, null, 2), 'utf8');
console.log('Successfully wrote audio scripts to:', targetPath);

// Also copy to public/data/topic-audio-scripts.json for static runtime fetching if needed
const publicDir = path.join(__dirname, '..', 'public', 'data');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}
const publicPath = path.join(publicDir, 'topic-audio-scripts.json');
fs.writeFileSync(publicPath, JSON.stringify(audioNarrations, null, 2), 'utf8');
console.log('Successfully copied audio scripts to:', publicPath);
