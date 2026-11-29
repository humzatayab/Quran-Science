import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function countWords(str) {
  if (!str) return 0;
  const cleaned = str.replace(/\[pause\]/gi, ' ').trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter(Boolean).length;
}

export const storyYusuf = {
  id: "story-yusuf",
  slug: "yusuf",
  title: {
    ur: "سیدنا یوسف علیہ السلام: کنویں کی گہرائی سے مصر کے تخت تک",
    roman: "Hazrat Yusuf Alaihis Salam: Kunway ki Gehrai se Misr ke Takht tak",
    en: "Prophet Yusuf (pbuh): From the Depths of the Well to the Throne of Egypt"
  },
  subtitle: {
    ur: "حسن القصص، صبر، پاکدامنی اور الٰہی تدبیر کی لازوال داستان",
    roman: "Ahsan-ul-Qasas: Sabr, Pakdamani aur Ilahi Tadbeer ki Lazawal Dastan",
    en: "The Best of Stories: An Eternal Narrative of Patience, Purity, and Divine Wisdom"
  },
  summary: {
    ur: "یہ قصہ حضرت یوسف علیہ السلام کے بچپن کے خواب، بھائیوں کے حسد، کنویں کی تنہائی، عزیزِ مصر کے محل کے امتحانات اور قید خانے کی صعوبتوں سے گزر کر مصر کے تخت پر فائز ہونے اور خاندان کے ملاپ کی سچی اور ایمان افروز داستان ہے۔",
    roman: "Yeh qissa Hazrat Yusuf Alaihis Salam ke bachpan ke khwab, bhaiyon ke hasad, kunway ki tanhai, Aziz-e-Misr ke mahal ke imtehanat aur qaid khanay ki mushkilat se guzar kar Misr ke takht par faiz hone aur khandan ke milap ki sachi aur imaan-afroz dastan hai.",
    en: "The stirring chronicle of Prophet Yusuf (pbuh), traversing from fraternal jealousy and the solitary well, through palace trials and years of imprisonment, culminating in sovereign leadership over Egypt and a sublime family reconciliation."
  },
  figure: {
    ur: "یوسف علیہ السلام",
    roman: "Hazrat Yusuf Alaihis Salam",
    en: "Prophet Yusuf (peace be upon him)"
  },
  category: "prophet-story",
  mainSurahs: [12],
  estimatedMinutes: 0,
  wordCount: 0,
  ageGuide: "all",
  openingLine: "Kanaan ki pur-sukoon sarzameen par hawaein ek aesi azeem dastan ki khushbu laa rahi theen, jise parwardigar ne khud 'Ahsan-ul-Qasas' yaani sab se behtareen qissa qarar diya hai.",
  segments: [
    {
      id: "yusuf-01",
      order: 1,
      kind: "narration",
      title: {
        ur: "حسن القصص اور وحی کا نزول",
        roman: "Ahsan-ul-Qasas aur Wahi ka Nuzool",
        en: "The Best of Stories and Divine Revelation"
      },
      text: "Kanaan ki pur-sukoon sarzameen par hawaein ek aesi azeem dastan ki khushbu laa rahi theen, jise parwardigar ne khud 'Ahsan-ul-Qasas' yaani sab se behtareen qissa qarar diya hai. [pause] Zara sochiye, Makkah ke mushrikeen ne jab Nabi Kareem Hazrat Muhammad Mustafa Sallallahu Alaihi Wasallam ke samne aakar yeh sawal kiya ke Bani Israil Kanaan se Misr kaise pohnchay, toh Allah Ta'ala ne Surah Yusuf nazil farma kar na sirf unke sawal ka jawab diya, balke insani taareekh ka sab se dil-nasheen, sabaq-amooz aur rooh-parwar waqiya bayan farma diya. Yeh dastan kisi aam badshah ya jangi fateh ki nahi hai, balke yeh aik masoom bachay ke sabr, aik baap ke aansuon, aik naujawan ki pakdamani aur parwardigar ki nadeeda tadbeer ka karishma hai. Mufassireen likhte hain ke is poori surah mein gham aur khushi ka aesa ajeeb tana bana hai ke jab bhi koi ghamzada insaan isay sachay dil se sunta hai, toh uske dil ko ajeeb itmeenan aur dharas mil jaati hai. Yeh dastan humein sikhati hai ke halaat kitne hi tareek kyun na ho jayein, jab Allah kisi ke sath hota hai, toh kunway ki tareekiyon se bhi shahana takht ke raaste nikal aate hain. Ab quran-e-kareem ka azeem irshad suniye jahan is qissay ke aala maqam ka elaan kiya gaya hai.",
      basis: ["quran", "tafsir"],
      sources: ["Tafsir Ibn Kathir", "Tafheem-ul-Quran"],
      wordCount: 0
    },
    {
      id: "yusuf-02",
      order: 2,
      kind: "ayah-moment",
      title: {
        ur: "بہترین قصے کا تعارف: آیات ۱ تا ۳",
        roman: "Ahsan-ul-Qasas ka Taaruf: Ayaat 1 ta 3",
        en: "Introduction to the Best of Stories: Verses 1 to 3"
      },
      text: "Ab Quran-e-Hakeem ki Surah Yusuf ki ibtedai teen aayat suniye, jin mein Allah Ta'ala ne is wahi ko sab se behtareen qissa qarar de kar bayan farmaya hai.",
      ayah: {
        surah: 12,
        ayahStart: 1,
        ayahEnd: 3
      },
      basis: ["quran"],
      sources: ["Tafsir Ibn Kathir"],
      wordCount: 0
    },
    {
      id: "yusuf-03",
      order: 3,
      kind: "narration",
      title: {
        ur: "گیارہ ستارے اور سچا خواب",
        roman: "Gyaarah Sitaray aur Sacha Khwab",
        en: "The Dream of Eleven Stars"
      },
      text: "Subah ka waqt tha jab chhotay se Hazrat Yusuf Alaihis Salam (عليه السلام) ne neend se jaag kar apne shafiq walid Hazrat Yaqoob Alaihis Salam (عليه السلام) ki godh mein sar rakha. [pause] Unke noorani chehre par aik hairat aur azeem khushi ki chamak thi. Unhon ne aahista se apne walid se kaha ke pyare abba jaan, maine raat khwab mein dekha hai ke gyaarah sitaray, sooraj aur chaand mere samne sajda-reez hain. Hazrat Yaqoob Alaihis Salam (عليه السلام) jo khud Allah ke bar-guzeeda nabi the aur unke walid Hazrat Ishaq Alaihis Salam aur dada Hazrat Ibrahim Alaihis Salam (عليه السلام) the, woh foran samajh gaye ke yeh koi aam khwab nahi hai. Yeh is baat ki taraf nadeeda bashaarat thi ke Allah Ta'ala is masoom bachay ko azeem martaba ata farmayega, unhein batoon ki teh tak pohnchne ki hikmat sikhayega aur aal-e-Yaqoob par apni azeem naimatein poori farmayega. Lekin Hazrat Yaqoob Alaihis Salam (عليه السلام) insani nafs ki kamzoriyon aur hasad ki aag se bakhoobi waqif the. Unhon ne bade naram andaz mein naseehat farmai ke aye mere pyare betay, apna yeh khwab apne bhaiyon ke samne hargiz bayan na karna, warna shaitan unke dilon mein waswasa daal kar tumhare khilaf koi gehri saazish tayyar kar dega. Shaitan toh insaan ka khula dushman hai.",
      basis: ["quran", "tafsir"],
      sources: ["Tafsir Ibn Kathir", "Ma'ariful Quran"],
      wordCount: 0
    },
    {
      id: "yusuf-04",
      order: 4,
      kind: "ayah-moment",
      title: {
        ur: "خواب اور باپ کی نصیحت: آیات ۴ تا ۶",
        roman: "Khwab aur Baap ki Naseehat: Ayaat 4 ta 6",
        en: "The Dream and Paternal Counsel: Verses 4 to 6"
      },
      text: "Ab Surah Yusuf ki aayat chaar se chhe tak suniye, jahan is roohani khwab aur Hazrat Yaqoob Alaihis Salam ki shafiqana naseehat ka zikr farmaya gaya hai.",
      ayah: {
        surah: 12,
        ayahStart: 4,
        ayahEnd: 6
      },
      basis: ["quran"],
      sources: ["Tafsir Ibn Kathir"],
      wordCount: 0
    },
    {
      id: "yusuf-05",
      order: 5,
      kind: "narration",
      title: {
        ur: "حسد کی آگ اور کنویں کا اندھیرا",
        roman: "Hasad ki Aag aur Kunway ka Andhera",
        en: "The Fire of Envy and the Dark Well"
      },
      text: "Hazrat Yaqoob Alaihis Salam (عليه السلام) ke barah betay the. Yusuf aur unke sagay bhai Binyameen unhein apni masoomiyat aur naik aadat ki wajah se behad azeez the. Dosray bhaiyon ke dilon mein hasad ka kaanta chubhne laga. Woh aapas mein sargoshiyan karne lagay ke hum aik taaqatwar jamaat hain, mehnat mazdoori karte hain, lekin hamare walid Yusuf aur uske bhai ko hum par tarjeeh dete hain. [pause] Unhon ne aapas mein faisla kiya ke ya toh Yusuf ko qatal kar do ya kisi aesi door-daraz be-aab-o-giyah sarzameen par phenk aao jahan se woh kabhi wapas na aa sakay, taake tumhare baap ka rukh sirf tumhari taraf ho jaye aur uske baad tum naik ban jana. Bhaiyon mein se aik ne mashwara diya ke qatal mat karo, balke kisi gehre be-aabaad kunway mein daal do, taake koi guzarne wala qafla usay nikaal kar le jaye. Agle din woh walid ke paas aaye aur bade chhal se unhein manaya ke Yusuf ko hamare sath sahra mein sair aur khail kood ke liye bhej dein. Hazrat Yaqoob Alaihis Salam (عليه السلام) ka dil dharak raha tha, farmaya ke mujhe khauf hai ke tumhari ghaflat mein koi bheriya usay na khaa jaye. Bhaiyon ne yaqeen dilaya ke hum taaqatwar log mojood honge toh bheriya kaise chhu sakta hai. Sahra mein pohnchte hi unki asliyat saamne aa gayi. Unhon ne masoom Yusuf Alaihis Salam ka kurta utaar liya aur unhein aik anjaan gehre kunway ki tareekiyon mein gira diya. Phir sham ke waqt jhooti aah-o-pukaar karte hue walid ke samne aaye aur bakri ka jhoota khoon lagaya hua kurta pesh kar ke kehne lagay ke hum daur laga rahe the aur Yusuf ko saaman ke paas chhorr gaye the ke bheriye ne usay khaa liya. Hazrat Yaqoob Alaihis Salam ne unki baat sun kar farmaya: Yeh tumhare nafs ne aik baat ghadh li hai, pas ab sabr hi behtar hai, aur jo tum bayan karte ho us par sirf Allah hi se madad mangi ja sakti hai.",
      basis: ["quran", "tafsir"],
      sources: ["Tafsir Ibn Kathir", "Ma'ariful Quran", "Tafheem-ul-Quran"],
      wordCount: 0
    },
    {
      id: "yusuf-06",
      order: 6,
      kind: "narration",
      title: {
        ur: "مصر کا قافلہ اور عزیز کا محل",
        roman: "Misr ka Qafla aur Aziz ka Mahal",
        en: "The Egyptian Caravan and the Palace of the Aziz"
      },
      text: "Kunway ke thanday aur tareek andheron mein aik masoom bacha akela baitha tha, lekin Allah Ta'ala ne wahi ke zariye unke dil ko tasalli ata farmai ke aik din aayega jab tum inhein inki is harkat se aagah karoge aur yeh samajh bhi na sakenge. [pause] Qudrat ki tadbeer harkat mein aa chuki thi. Madyan se Misr ki taraf safar karne wala aik tijarati qafla us sahra se guzra. Unhon ne paani talaash karne ke liye apne saqqa ko kunway par bheja. Jab us ne apna dol neechay utara aur kheench kar oopar laya, toh aik nihayat haseen-o-jameel noorani bachay ko dol se lipta dekh kar pukaar utha: Aye khushkhabri! Yeh toh aik khoobsurat larka hai! Qaflay walon ne unhein qeemti saaman samajh kar chupa liya aur Misr ki mandi mein pohncha diya. Wahan unhein chand ginti ke dirhamon ke badlay baich diya gaya. Lekin dekhiye Allah ka fazl, unhein khareedne wala koi aam aadmi nahi balke Misr ki saltanat ka bazeer aur maaliyaat ka nigran Aziz-e-Misr tha. Aziz ne ghar aakar apni biwi se kaha ke is bachay ko ba-izzat tareeqay se rakho, ajab nahi ke yeh humein faida pohnchaye ya hum isay apna beta hi bana lein. Is tarah Allah Ta'ala ne Yusuf Alaihis Salam ko Misr ki sarzameen par izzat ke sath thehra diya taake unhein batoon ki teh aur mamlaat ki hikmat sikha sake. Allah apne kaam par poori tarah ghalib hai, lekin aksar log is haqeeqat se be-khabar rehte hain.",
      basis: ["quran", "tafsir", "context"],
      sources: ["Tafsir Ibn Kathir", "Tafheem-ul-Quran"],
      wordCount: 0
    },
    {
      id: "yusuf-07",
      order: 7,
      kind: "narration",
      title: {
        ur: "پاکدامنی کا امتحان اور بند دروازے",
        roman: "Pakdamani ka Imtihan aur Band Darwazay",
        en: "The Trial of Virtue and Locked Doors"
      },
      text: "Waqt guzarta gaya aur Hazrat Yusuf Alaihis Salam (عليه السلام) aik ba-waqar, aala seerat aur be-misaal husn wale naujawan ban gaye. Aziz-e-Misr ke mahal mein har aasaish mojood thi, lekin unka dil hamesha Allah ke khauf aur shukr-guzari se aabaad rehta tha. Phir aazmaish ka aik nihayat kathan marhala aaya. Aziz ki biwi unke husn aur paakiza kirdar se mutassir hokar gunah ki taraf maayil ho gayi. Aik din us ne mahal ke tamam darwazon ko mazbooti se band kar diya aur unhein gunah ki dawat di. [pause] Zara sochiye, aik taraf jawani, tanhai, band darwazay aur hakoomat ke aala tareen mehal ka dabdaba tha, lekin doosri taraf Yusuf Alaihis Salam ke seenay mein khauf-e-Khuda ki shama roshan thi. Unhon ne foran farmaya: Ma'adh-Allah! Allah ki panaah! Mere rab ne mujhe azeem izzat di hai, aur zaalimeen kabhi falaah nahi paate. Woh darwazay ki taraf bhaagay, peeche se aurat ne unka kurta pakad kar kheencha jo peechay se phat gaya. Darwaza khula toh samne Aziz-e-Misr khada tha. Aurat ne foran ilzaam lagaya ke jo tumhari biwi ke sath bura iradah kare uski saza qaid ya dardnaak azaab ke siwa kya ho sakti hai? Hazrat Yusuf Alaihis Salam ne nihayat wuqat aur sachai se farmaya ke is ne mujhe behkane ki koshish ki thi. Usi waqt ghar ke aik samajhdaar gawah ne faisla diya ke agar qamees aagay se phata hai toh aurat sachi hai aur yeh jhoota hai, aur agar qamees peechay se phata hai toh aurat jhooti hai aur yeh sacha hai. Jab Aziz ne dekha ke kurta peechay se phata hua hai, toh us ne kaha: Yeh tum auraton ki chaal hai, beshak tumhari chaalein badi sakht hoti hain. Yusuf, tum is baat se darguzar karo, aur aye aurat, tu apne gunah ki maafi maang.",
      basis: ["quran", "tafsir"],
      sources: ["Tafsir Ibn Kathir", "Ma'ariful Quran"],
      wordCount: 0
    },
    {
      id: "yusuf-08",
      order: 8,
      kind: "narration",
      title: {
        ur: "شہر کی عورتیں اور قید خانے کا انتخاب",
        roman: "Shehar ki Auratein aur Qaid Khanay ka Intekhab",
        en: "The Women of the City and the Choice of Prison"
      },
      text: "Yeh baat poore shehar mein phail gayi ke Aziz ki biwi apne ghulaam par farefta ho gayi hai aur usay gunah par aamadah karti hai. Jab us aurat ne shehar ki aala tabqay ki auraton ki tana-zani suni, toh us ne unki aik azeem dawat ki aur har aik ke haath mein phal kaatne ke liye aik aik chhuri pakda di. Phir us ne Hazrat Yusuf Alaihis Salam ko hukm diya ke un auraton ke samne aao. Jaise hi Yusuf Alaihis Salam (عليه السلام) unke samne tashreef laye, unke noorani husn aur jalal ko dekh kar woh dhang reh gayeen. Be-ikhtiyari mein unhon ne phalon ki jagah apne haath kaat liye aur pukaar utheen: Hasha-lillah! Yeh koi insaan nahi ho sakta, yeh toh koi azeem-ush-shaan buzurg farishta hai! Aziz ki biwi ne takabbur se kaha: Yahi woh hai jis par tum mujhe malamat karti theen, agar is ne mera hukm na maana toh yeh zaleel ho kar qaid mein daal diya jayega. Us nazuk lamhe mein Hazrat Yusuf Alaihis Salam ne dunya ki aasaish aur gunah ke muqablay mein Allah ki raza aur qaid khanay ki sakhtiyon ko gale lagana behtar samjha. Unhon ne aasmaan ki taraf haath utha kar azeem dua mangi: Aye mere Rab, jis gunah ki taraf yeh mujhe bulaati hain, uske muqablay mein mujhe qaid khana zyada mehboob hai. Agar tu ne inki chaalon ko mujh se na phera toh main inki taraf maayil ho jaunga aur jahileen mein se ho jaunga. Parwardigar ne apne paak-baaz banday ki faryaad sun li aur unhein qaid khanay bhej diya gaya, halan-ke unki begunahi ke tamam dalael bilkul saaf the.",
      basis: ["quran", "tafsir"],
      sources: ["Tafsir Ibn Kathir", "Tafheem-ul-Quran"],
      wordCount: 0
    },
    {
      id: "yusuf-09",
      order: 9,
      kind: "narration",
      title: {
        ur: "قید خانے میں دعوتِ توحید اور خوابوں کی تعبیر",
        roman: "Qaid Khanay mein Dawat-e-Tauheed aur Khwabon ki Taabeer",
        en: "Dawah to Monotheism and Dream Interpretations in Prison"
      },
      text: "Qaid khana aik tareek aur takleef-deh jagah tha, lekin Hazrat Yusuf Alaihis Salam (عليه السلام) ke wahan qadam rakhte hi us andheri kothri mein noor-e-imaan phail gaya. Unke aala akhlaq, sachai, shafaqat aur ibadat ko dekh kar tamam qaidi unki izzat karne lagay. Unhi dinon badshah ke do ahem mulaazim—aik sharbat pilane wala saaqi aur doosra shahi rotiyan banane wala baawarchi—kisi jurm mein qaid ho kar aaye. Dono ne alag alag khwab dekhe aur Yusuf Alaihis Salam se unki taabeer daryaft ki. Saaqi ne kaha ke maine dekha ke main angooron ka ras nichor kar badshah ke piyale mein daal raha hoon. Doosray ne kaha ke maine dekha ke mere sar par rotiyon ki tokri hai jise parinday noach kar khaa rahe hain. [pause] Dekhiye aik sacha daee har moqay ko dawat-e-haq ka zariya banata hai. Yusuf Alaihis Salam ne taabeer batane se pehle unhein dawat-e-tauheed pesh ki. Farmaya: Aye mere qaid ke sathiyo! Zara socho, kya alag alag banaye hue rab behtar hain ya woh aik akela Allah jo sab par ghalib hai? Tum jin butoon ki pooja karte ho woh sirf tumhare aur tumhare baap dada ke taraashe hue naam hain jinki Allah ne koi daleel nazil nahi ki. Hukm sirf Allah hi ka hai, us ne farmana diya hai ke uske siwa kisi ki ibadat na karo. Phir unhon ne khwabon ki taabeer bayan farmai ke tum mein se aik toh ba-izzat riha hokar dobara badshah ko sharbat pilayega, jabke doosray ko sooli par charhaya jayega aur parinday uska sar nochein ge. Faisla wohi hua jo Yusuf Alaihis Salam ne bataya tha. Unhon ne riha hone wale saaqi se farmaya ke apne badshah ke samne mera zikr karna ke aik begunah shakhs qaid hai, lekin shaitan ne us saaqi ko bhula diya aur Yusuf Alaihis Salam kai saal mazeed qaid mein rahe.",
      basis: ["quran", "tafsir"],
      sources: ["Tafsir Ibn Kathir", "Ma'ariful Quran"],
      wordCount: 0
    },
    {
      id: "yusuf-10",
      order: 10,
      kind: "narration",
      title: {
        ur: "بادشاہ کا خواب اور سات خوشے",
        roman: "Badshah ka Khwab aur Saat Khoshay",
        en: "The King's Dream and Seven Ears of Wheat"
      },
      text: "Kai baras guzar gaye. Misr ke azeem badshah ne aik ajeeb-o-ghareeb aur khaufnaak khwab dekha. Us ne dekha ke saat moti taaza gaayein hain jinhein saat dubli patli gaayein khaa rahi hain, aur anaj ke saat sabz khoshay hain aur saat doosray sookh kar khushk ho chuke hain. [pause] Subah badshah ne apne tamam darbaariyon, najoomiyon aur aalimoon ko jama kiya aur farmaya ke agar tum khwab ki taabeer jante ho toh mujhe batao. Sab ne ajiz aakar kaha: Yeh toh parishan khwabon ke khayalaat hain, aur hum aese khwabon ki taabeer nahi jaante. Us lamhe us riha hone wale saaqi ko saalon baad qaid khanay mein baithay Hazrat Yusuf Alaihis Salam ki yaad aayi. Us ne badshah se ijazat li aur daurta hua qaid khanay pohncha. Us ne pukaar kar kaha: Aye Yusuf, aye sachay insaan! Humein is khwab ki haqeeqat samjhao. Hazrat Yusuf Alaihis Salam ne baghair kisi shart ya badlay ke, azeem hamdardi ke sath poora mansooba bayan farma diya. Farmaya ke tum lagataar saat saal tak kheti baari karoge. Jo fasal kaato, usay uske khoshon ke andar hi rehne dena siwaye us thoday se anaj ke jo tumhein khana ho. Phir uske baad saat saal nihayat sakht qahatsali ke aayenge jo us tamam anaj ko khaa jayenge jo tum ne pehle se jama kar ke rakha hoga. Aur phir uske baad aik aesa saal aayega jis mein khoob barish hogi aur log roghan aur angooron ka ras nichorein ge. Yeh aesi hikmat-e-amli thi jis ne Misr ko azeem halakat se bachane ka rasta dikha diya.",
      basis: ["quran", "tafsir"],
      sources: ["Tafsir Ibn Kathir", "Tafheem-ul-Quran"],
      wordCount: 0
    },
    {
      id: "yusuf-11",
      order: 11,
      kind: "narration",
      title: {
        ur: "بے گناہی کا ثبوت اور خزانوں کی سپردگی",
        roman: "Begunahi ka Saboot aur Khazano ki Supurdagi",
        en: "Proof of Innocence and Charge of the Treasuries"
      },
      text: "Jab badshah ne yeh la-jawaab taabeer aur mansooba suna toh woh dhang reh gaya. Us ne foran hukm diya ke us shakhs ko mere paas lao. Lekin dekhiye azeem kirdaar ka mustaqil mizaaj! Hazrat Yusuf Alaihis Salam ne qaid se foran nikalne ki jaldi nahi ki. Unhon ne qasid se farmaya ke apne badshah ke paas wapas jao aur daryaft karo ke un auraton ka kya maamla tha jinhon ne apne haath kaat liye the? Mera rab unki chaalon ko bakhoobi jaanta hai. Badshah ne un tamam auraton ko aur Aziz ki biwi ko talab kiya aur poocha ke jab tum ne Yusuf ko behkana chaha tha toh tumhara kya tajarba raha? Un tamam auraton ne bila jhijhak gawahi di: Hasha-lillah! Hum ne Yusuf mein buraee ka aik zarra bhi nahi paaya. Aziz ki biwi ne khullam khulla aitraaf kiya: Ab sachai khul kar samne aa chuki hai, maine hi usay behkane ki koshish ki thi aur woh bila-shuba sachon mein se hai. Yeh is liye taake Aziz jaan le ke maine uski ghair-hazri mein uski khayanat nahi ki thi. Jab mukammal taur par begunahi aur sharafat saabit ho gayi, toh badshah ne unhein azeem shaan ke sath riha karwaya aur kaha ke aaj se tum hamare darbar mein ba-waqar aur qabil-e-aitimad afsar ho. Hazrat Yusuf Alaihis Salam ne farmaya: Mujhe zameen ke khazano par muqarrar kar dijiye, main hifazat karne wala aur ilm rakhne wala hoon. Is tarah Allah Ta'ala ne Yusuf Alaihis Salam ko Misr ki sarzameen par azeem ikhtiyar ata farma diya.",
      basis: ["quran", "tafsir"],
      sources: ["Tafsir Ibn Kathir", "Tafheem-ul-Quran"],
      wordCount: 0
    },
    {
      id: "yusuf-12",
      order: 12,
      kind: "narration",
      title: {
        ur: "کنعان سے غلے کی تلاش اور بھائیوں کی آمد",
        roman: "Kanaan se Ghallay ki Talash aur Bhaiyon ki Aamad",
        en: "Searching for Grain from Canaan and the Brothers' Arrival"
      },
      text: "Saat khush-hali ke saal guzarne ke baad, jaisa ke Yusuf Alaihis Salam ne farmaya tha, azeem qahat ne poore khittay ko apni lapait mein le liya. Misr ke ird-gird ke tamam ilaqa jaat—jin mein Kanaan ki sarzameen bhi shamil thi—bhook aur khushksali ka shikaar ho gaye. Kanaan mein khabar pohnchi ke Misr ka azeem wazeer-e-maaliyaat nihayat insaaf aur paimanay ke sath anaj taqseem kar raha hai. Hazrat Yaqoob Alaihis Salam ne apne das beton ko anaj khareedne ke liye Misr rawana kiya, lekin Binyameen ko apne paas roak liya. [pause] Bhai darbar-e-Misr mein dakhil hue. Jaise hi Hazrat Yusuf Alaihis Salam ki nazar un par padi, unhon ne apne unhi bhaiyon ko foran pehchan liya jinhon ne unhein kunway mein phenka tha, lekin bhai unhein bilkul na pehchan sakay kyunke unke wehm-o-gumaan mein bhi nahi tha ke kunway mein mara samjha jane wala bacha aaj Misr ke azeem shahi takht par baitha hoga. Yusuf Alaihis Salam ne unhein poora anaj diya aur narm lehjay mein farmaya ke agli baar aao toh apne us baap-sharik bhai (Binyameen) ko zaroor sath lana, kya tum dekhte nahi ke main kaisa poora naap deta hoon aur behtareen mezbaan hoon? Agar tum usay na laaye toh mere paas tumhare liye koi anaj nahi hoga aur mere qareeb bhi mat aana. Unhon ne apne mulaazimon ko khufya hukm diya ke jo raqam yeh anaj ke badlay laaye the, woh inki boriyon ke andar hi wapas rakh do, taake jab yeh ghar pohnchein toh is naimat ko dekh kar dobara aane par aamadah hon.",
      basis: ["quran", "tafsir"],
      sources: ["Tafsir Ibn Kathir", "Ma'ariful Quran"],
      wordCount: 0
    },
    {
      id: "yusuf-13",
      order: 13,
      kind: "narration",
      title: {
        ur: "شاہی پیالہ اور یعقوب علیہ السلام کا درد",
        roman: "Shahi Piyala aur Yaqoob Alaihis Salam ka Dard",
        en: "The Royal Cup and Yaqoob's Profound Grief"
      },
      text: "Bhai Kanaan wapas pohnchay aur walid se aakar ilteja ki ke jab tak hum Binyameen ko sath nahi le jayenge, humein anaj nahi milega. Hazrat Yaqoob Alaihis Salam ne gham se farmaya: Kya main iske baray mein tum par waisa hi bharosa karoon jaisa is se pehle uske bhai Yusuf ke baray mein kiya tha? Allah hi behtareen muhafiz hai aur woh sab se badhkar raham karne wala hai. Jab unhon ne boriyan kholeen aur apni raqam wapas paayi, toh walid ko aamadah kar liya. Yaqoob Alaihis Salam ne un se Allah ka pakka ahed liya ke tum har haal mein usay wapas laoge, siwaye iske ke tum sab ghir jao. Aur naseehat ki ke Misr ke shehar mein aik hi darwazay se dakhil na hona balke mukhtalif darwazon se dakhil hona, taake nazar-e-bad se bache raho. Jab woh Misr pohnchay, toh Yusuf Alaihis Salam ne tanhai mein apne sagay bhai Binyameen ko galay lagaya aur sachai bata di ke main tumhara wahi bhai Yusuf hoon, ab inki maazi ki baaton par ranjeeda mat hona. Phir unhon ne Binyameen ko apne paas rokne ke liye aik tadbeer ikhtiyar ki. Anaj ki boriyan bharte waqt badshah ka qeemti peenay ka piyala Binyameen ki bori mein rakhwa diya gaya. Qafla rawana hua hi tha ke aik pukaarne wale ne pukaara: Aye qaflay walo! Tum chor ho! Bhai hairan reh gaye aur kehne lagay ke hamari boriyaan talash kar lo, jiski bori se niklay wohi saza ke taur par tumhara ghulam ban kar rahega. Talashi li gayi toh piyala Binyameen ki bori se nikal aaya. Bhaiyon ne sharmindagi mein aakar keh diya ke agar is ne chori ki hai toh iske aik bhai ne bhi pehle chori ki thi. Yusuf Alaihis Salam ne is baat ko apne dil mein chupa liya aur koi ghussa zahir na kiya. Binyameen ko roak liya gaya aur sab se bada bhai sharm ke maare wahin thehar gaya ke main baap ko kya munh dikhaunga.",
      basis: ["quran", "tafsir"],
      sources: ["Tafsir Ibn Kathir", "Tafheem-ul-Quran"],
      wordCount: 0
    },
    {
      id: "yusuf-14",
      order: 14,
      kind: "narration",
      title: {
        ur: "ملاقات، قمیص کی خوشبو اور خواب کی تعبیر",
        roman: "Mulaqat, Khushbu aur Khwab ki Taabeer",
        en: "Reunion, Scent of the Shirt, and Fulfillment of the Dream"
      },
      text: "Jab baqi bhai Kanaan wapas pohnchay aur poori dastan sunai, toh Hazrat Yaqoob Alaihis Salam ka gham taaza ho gaya. Unki aankhein ro ro kar sufaid ho chukeen aur beenai chali gayi thi. Unhon ne farmaya: Main toh apne ranj aur gham ki faryaad sirf Allah ke samne karta hoon, aur main Allah ki taraf se woh baatein jaanta hoon jo tum nahi jaante. [pause] Unhon ne beton ko hukm diya ke jao, Yusuf aur uske bhai ki talaash karo aur Allah ki rehmat se kabhi na-umeed mat hona. Bhai dobara Misr aaye aur intehai ajizi se kaha ke aye azeez, hum par azeem museebat aa padi hai, hum thodi si naqis raqam laaye hain, humein khairat ke taur par anaj ata farma dijiye. Us lamhe Hazrat Yusuf Alaihis Salam ka dil bhar aaya. Unhon ne parda utha diya aur farmaya: Kya tumhein maaloom hai ke tum ne Yusuf aur uske bhai ke sath kya kiya tha jab tum nadaan the? Bhaiyon ne hairat aur dahshat se dekh kar pukaara: Kya sach-much tum hi Yusuf ho? Farmaya: Haan, main Yusuf hoon aur yeh mera bhai hai. Allah ne hum par azeem ehsan farmaya hai. Jo shakhs taqwa aur sabr ikhtiyar karta hai, Allah aese naik logon ka ajar kabhi zaaya nahi karta. Bhaiyon ne sharminda hokar aitraaf kiya ke Allah ne tumhein hum par fazeelat di hai aur hum hi khata-kaar the. Yusuf Alaihis Salam ne azeem aala-zarfi se farmaya: Aaj tum par koi malamat nahi, Allah tumhein muaaf farmaye aur woh sab se badhkar raham karne wala hai. Phir unhon ne apna kurta diya ke yeh mere walid ke chehre par daal dena, unki beenai laut aayegi, aur poore khandan ko le aao. Kanaan mein baithe Yaqoob Alaihis Salam ne saikron meel door se pukaar kar kaha: Agar tum mujhe behka hua na samjho, toh mujhe Yusuf ki khushbu aa rahi hai! Kurta aate hi unki aankhein roshan ho gayeen. Poora khandan Misr pohncha. Yusuf Alaihis Salam ne apne walidain ko shahi takht par baithaya aur sab unke samne shukr aur taazeem mein jhuk gaye. Yusuf Alaihis Salam ne pukaar kar kaha: Aye mere pyare abba jaan! Yeh hai mere us pehle khwab ki taabeer jo mere Rab ne sachi kar dikhai! Phir unhon ne intehai ajizana dua mangi: Aye mere Rab, tu ne mujhe hukumat di, batoon ki teh sikhai, dunya aur aakhirat mein tu hi mera kaar-saaz hai, mera khatma Islam par farma aur mujhe naik logon mein shamil farma.",
      basis: ["quran", "tafsir"],
      sources: ["Tafsir Ibn Kathir", "Ma'ariful Quran", "Tafheem-ul-Quran"],
      wordCount: 0
    }
  ],
  lessons: [
    {
      ur: "حسد انسان کو اندھا کر دیتا ہے لیکن اللہ کی تدبیر تمام انسانی سازشوں پر غالب رہتی ہے۔",
      roman: "Hasad insaan ko andha kar deta hai lekin Allah ki tadbeer tamam insani saazishon par hamesha ghalib rehti hai.",
      en: "Jealousy blinds the human heart, yet divine providence unconditionally triumphs over every human conspiracy."
    },
    {
      ur: "گناہ کے مواقع اور بند دروازوں کے باوجود اللہ کا خوف اور پاکدامنی ہی مومن کا اصل زیور ہے۔",
      roman: "Gunah ke mawamqe aur band darwazon ke bawajood Allah ka khauf aur pakdamani hi momin ka asal zewar hai.",
      en: "Confronting sin behind closed doors with God-consciousness and chastity is the true hallmark of faith."
    },
    {
      ur: "مصیبتوں پر صبرِ جمیل اور اللہ کی رحمت سے کبھی ناامید نہ ہونا مومن کی پہچان ہے۔",
      roman: "Maseebaton par sabr-e-jameel aur Allah ki rehmat se kabhi na-umeed na hona momin ki pehchan hai.",
      en: "Enduring tribulations with 'beautiful patience' (Sabrun Jameel) and never despairing of divine mercy."
    },
    {
      ur: "طاقت اور اقتدار ملنے پر انتقام کے بجائے عفو و درگزر اور معافی ہی انبیاء کا شیوہ ہے۔",
      roman: "Taaqat aur iqtedar milne par inteqam ke bajaye afw-o-darguzar aur muaafi hi anbiya ka shewa hai.",
      en: "Responding to power and triumph with boundless forgiveness rather than vengeance is the noble legacy of the Prophets."
    },
    {
      ur: "ہر کامیابی اور نعمت کے عروج پر بھی انسان کو خاتمہ بالخیر اور حسنِ انجام کی فکر رہنی چاہیے۔",
      roman: "Har kamyabi aur naimat ke urooj par bhi insaan ko khatma bil-khair aur husn-e-anjaam ki fikr rehni chahiye.",
      en: "Even at the pinnacle of worldly success and authority, the believer's supreme aspiration is departing this life upon submission to God."
    }
  ],
  ayahReferences: [
    { surah: 12, ayahStart: 1, ayahEnd: 3, usedFor: "Ahsan al-Qasas introductory verses" },
    { surah: 12, ayahStart: 4, ayahEnd: 6, usedFor: "Yusuf's dream of eleven stars, sun and moon" },
    { surah: 12, ayahStart: 8, ayahEnd: 18, usedFor: "Brothers' jealousy, plotting, well, and shirt with false blood" },
    { surah: 12, ayahStart: 19, ayahEnd: 22, usedFor: "Caravan retrieval, sale in Egypt, and Aziz's palace" },
    { surah: 12, ayahStart: 23, ayahEnd: 29, usedFor: "Trial of virtue behind locked doors and torn shirt evidence" },
    { surah: 12, ayahStart: 30, ayahEnd: 35, usedFor: "Women of the city cutting hands and choosing prison" },
    { surah: 12, ayahStart: 36, ayahEnd: 42, usedFor: "Dawah to Tawheed in prison and two prisoners' dreams" },
    { surah: 12, ayahStart: 43, ayahEnd: 49, usedFor: "King's dream of seven fat and lean cows and ears of grain" },
    { surah: 12, ayahStart: 50, ayahEnd: 57, usedFor: "Vindication of innocence, release, and appointment over storehouses" },
    { surah: 12, ayahStart: 58, ayahEnd: 68, usedFor: "Brothers' arrival from Canaan during famine and condition for Benjamin" },
    { surah: 12, ayahStart: 69, ayahEnd: 86, usedFor: "The royal cup in Benjamin's sack and Yaqoob's profound grief" },
    { surah: 12, ayahStart: 87, ayahEnd: 101, usedFor: "Revelation of identity, shirt healing eyesight, fulfillment of dream, and final prayer" }
  ],
  hadithReferences: [],
  sources: [
    "Tafsir Ibn Kathir",
    "Tafheem-ul-Quran (Sayyid Abul A'la Maududi)",
    "Ma'ariful Quran (Mufti Muhammad Shafi Usmani)",
    "Qasas al-Anbiya (Ibn Kathir)"
  ],
  pronunciationNotes: [
    { ur: "یعقوب", latin: "Yaqoob" },
    { ur: "یوسف", latin: "Yusuf" },
    { ur: "بنیامین", latin: "Binyameen" },
    { ur: "کنعان", latin: "Kanaan" },
    { ur: "عزیز مصر", latin: "Aziz-e-Misr" }
  ],
  disclaimer: {
    ur: "قرآن مجید کے بیانات قطعی اور برحق ہیں۔ ضمنی تاریخی اور تفسیری تفصیلات مستند کتبِ تفسیر سے اخذ کی گئی ہیں، اور حقیقی علم صرف اللہ تعالیٰ کے پاس ہے۔",
    roman: "Quran Majeed ke bayanat qat'ee aur bar-haq hain. Zimni tareekhi aur tafseeri tafseelat mustanad kutub-e-tafsir se li gayi hain, aur haqeeqi ilm sirf Allah Ta'ala ke paas hai.",
    en: "Quranic narratives are infallible revelation. Auxiliary historical and exegetical commentary is sourced from classical tafsir collections, and ultimate knowledge belongs to Allah alone."
  },
  status: "draft",
  todoVerify: []
};

import { storyIbrahim } from './story-ibrahim.mjs';

// Compute words for Story 1
let totalWords1 = 0;
storyYusuf.segments.forEach(seg => {
  const w = countWords(seg.text);
  seg.wordCount = w;
  totalWords1 += w;
});
storyYusuf.wordCount = totalWords1;
storyYusuf.estimatedMinutes = Math.round(totalWords1 / 130);

// Compute words for Story 2
let totalWords2 = 0;
storyIbrahim.segments.forEach(seg => {
  const w = countWords(seg.text);
  seg.wordCount = w;
  totalWords2 += w;
});
storyIbrahim.wordCount = totalWords2;
storyIbrahim.estimatedMinutes = Math.round(totalWords2 / 130);

console.log('Story 1 (Yusuf) Computed:');
console.log('Total Segments:', storyYusuf.segments.length);
console.log('Total Words:', storyYusuf.wordCount);
console.log('Estimated Minutes:', storyYusuf.estimatedMinutes);

console.log('Story 2 (Ibrahim) Computed:');
console.log('Total Segments:', storyIbrahim.segments.length);
console.log('Total Words:', storyIbrahim.wordCount);
console.log('Estimated Minutes:', storyIbrahim.estimatedMinutes);

// Write to stories.json
const storiesJsonPath = path.join(__dirname, 'stories.json');
const data = {
  version: 1,
  stories: [storyYusuf, storyIbrahim]
};

fs.writeFileSync(storiesJsonPath, JSON.stringify(data, null, 2), 'utf8');
console.log('Saved Story 1 and Story 2 to stories.json successfully!');
