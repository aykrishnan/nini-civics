import type { Locale } from "@/i18n/config";
import { zhHans } from "./i18n/zh-Hans";
import { pl } from "./i18n/pl";

// Words from the N-400 (Part 9 "Have you ever..." questions and the Oath).
// The English `term` is always shown, because that is the word the officer
// will actually say. Definitions are plain-language meanings, NOT legal
// interpretations: never write anything here that tells someone how a
// question applies to their situation.
//
// es/hi text is a draft translation pending native-speaker review
// (see glossaryTranslationStatus below). Missing locales fall back to English.

export type GlossaryText = { meaning: string; example: string };
export type GlossaryEntry = {
  id: string;
  term: string;
  group: "oath" | "security" | "conduct" | "immigration" | "military";
  aliases?: string[];
  text: Partial<Record<Locale, GlossaryText>> & { en: GlossaryText };
};

/**
 * A whole language's glossary translation in its own file
 * (src/content/glossary/i18n/<code>.ts). Newer languages use this instead of
 * adding a column to every entry below; both forms are merged at load.
 */
export type GlossaryLocale = {
  status: "machine-draft" | "reviewed";
  groups: Record<GlossaryEntry["group"], string>;
  terms: Record<string, GlossaryText>;
};

export const glossaryTranslationStatus: Partial<Record<Locale, "machine-draft" | "reviewed">> = {
  es: "machine-draft",
  hi: "machine-draft",
};

export const glossaryGroups: Record<GlossaryEntry["group"], Partial<Record<Locale, string>> & { en: string }> = {
  oath: { en: "The Oath of Allegiance", es: "El Juramento de Lealtad", hi: "निष्ठा की शपथ" },
  security: { en: "Government and security", es: "Gobierno y seguridad", hi: "सरकार और सुरक्षा" },
  conduct: { en: "Conduct and crimes", es: "Conducta y delitos", hi: "आचरण और अपराध" },
  immigration: { en: "Immigration history", es: "Historial migratorio", hi: "इमिग्रेशन का इतिहास" },
  military: { en: "Military service", es: "Servicio militar", hi: "सैन्य सेवा" },
};

export const glossary: GlossaryEntry[] = [
  {
    id: "allegiance",
    term: "Allegiance",
    group: "oath",
    aliases: ["loyalty", "Oath of Allegiance", "fidelity"],
    text: {
      en: {
        meaning: "Loyalty to a country. In the Oath of Allegiance, new citizens promise loyalty to the United States and its Constitution.",
        example: "\"I will bear true faith and allegiance to the same\" means \"I will be truly loyal to the Constitution and laws of the United States.\"",
      },
      es: {
        meaning: "Lealtad a un país. En el Juramento de Lealtad, los nuevos ciudadanos prometen lealtad a Estados Unidos y a su Constitución.",
        example: "\"I will bear true faith and allegiance to the same\" significa \"seré verdaderamente leal a la Constitución y a las leyes de Estados Unidos\".",
      },
      hi: {
        meaning: "किसी देश के प्रति वफ़ादारी। निष्ठा की शपथ में नए नागरिक अमेरिका और उसके संविधान के प्रति वफ़ादार रहने का वादा करते हैं।",
        example: "\"I will bear true faith and allegiance to the same\" का मतलब है \"मैं अमेरिका के संविधान और कानूनों के प्रति सच्चा वफ़ादार रहूँगा/रहूँगी।\"",
      },
    },
  },
  {
    id: "renounce",
    term: "Renounce / abjure",
    group: "oath",
    aliases: ["abjure", "give up", "renunciation"],
    text: {
      en: {
        meaning: "To formally give something up. In the Oath, you renounce (give up) loyalty to any foreign ruler or country you were loyal to before.",
        example: "\"I absolutely and entirely renounce and abjure all allegiance... to any foreign prince, potentate, state, or sovereignty\" means you no longer owe loyalty to your former country's government.",
      },
      es: {
        meaning: "Abandonar algo formalmente. En el Juramento, usted renuncia a la lealtad a cualquier gobernante o país extranjero al que era leal antes.",
        example: "\"I absolutely and entirely renounce and abjure all allegiance... to any foreign prince, potentate, state, or sovereignty\" significa que ya no debe lealtad al gobierno de su país anterior.",
      },
      hi: {
        meaning: "किसी चीज़ को औपचारिक रूप से त्याग देना। शपथ में आप किसी भी विदेशी शासक या देश के प्रति अपनी पुरानी वफ़ादारी त्यागते हैं।",
        example: "\"I absolutely and entirely renounce and abjure all allegiance... to any foreign prince, potentate, state, or sovereignty\" का मतलब है कि अब आप अपने पुराने देश की सरकार के प्रति वफ़ादारी नहीं रखते।",
      },
    },
  },
  {
    id: "title-of-nobility",
    term: "Hereditary title / order of nobility",
    group: "oath",
    aliases: ["title of nobility", "nobility", "duke", "count", "baron", "noble"],
    text: {
      en: {
        meaning: "A special rank passed down in a family, such as duke, count, marquis, or baron. The United States has no nobility, so new citizens must give up any such title.",
        example: "If someone inherited the title \"Count\" in their home country, they would give it up when becoming a U.S. citizen. A university degree or a professional title like \"Doctor\" is not a title of nobility.",
      },
      es: {
        meaning: "Un rango especial que se hereda en una familia, como duque, conde, marqués o barón. Estados Unidos no tiene nobleza, así que los nuevos ciudadanos deben renunciar a cualquier título así.",
        example: "Si alguien heredó el título de \"Conde\" en su país de origen, renunciaría a él al hacerse ciudadano. Un título universitario o profesional, como \"Doctor\", no es un título de nobleza.",
      },
      hi: {
        meaning: "परिवार में पीढ़ी-दर-पीढ़ी मिलने वाला विशेष दर्जा, जैसे ड्यूक, काउंट, मार्क्विस या बैरन। अमेरिका में कोई कुलीन वर्ग नहीं है, इसलिए नए नागरिकों को ऐसी कोई भी उपाधि छोड़नी होती है।",
        example: "अगर किसी को अपने देश में विरासत में \"काउंट\" की उपाधि मिली है, तो अमेरिकी नागरिक बनते समय उसे छोड़ना होगा। विश्वविद्यालय की डिग्री या \"डॉक्टर\" जैसी पेशेवर उपाधि कुलीनता की उपाधि नहीं है।",
      },
    },
  },
  {
    id: "bear-arms",
    term: "Bear arms / noncombatant service",
    group: "oath",
    aliases: ["bear arms", "noncombatant", "work of national importance", "civilian direction"],
    text: {
      en: {
        meaning: "\"Bear arms\" means carry weapons and fight in the U.S. military. \"Noncombatant service\" means helping the military without fighting, like serving as a medic. \"Work of national importance under civilian direction\" means important non-military work for the country.",
        example: "The Oath asks if you will do these things \"when required by the law.\" Some people can take a modified Oath for religious or deeply held moral reasons. Ask an attorney if this applies to you.",
      },
      es: {
        meaning: "\"Bear arms\" significa portar armas y combatir en el ejército de EE. UU. \"Noncombatant service\" significa ayudar al ejército sin combatir, por ejemplo como médico. \"Work of national importance under civilian direction\" significa trabajo importante no militar para el país.",
        example: "El Juramento pregunta si usted hará estas cosas \"cuando lo exija la ley\". Algunas personas pueden hacer un Juramento modificado por razones religiosas o morales profundas. Consulte a un abogado si esto le aplica.",
      },
      hi: {
        meaning: "\"Bear arms\" का मतलब है अमेरिकी सेना में हथियार उठाकर लड़ना। \"Noncombatant service\" का मतलब है बिना लड़े सेना की मदद करना, जैसे चिकित्सक के रूप में। \"Work of national importance under civilian direction\" का मतलब है देश के लिए ज़रूरी गैर-सैन्य काम।",
        example: "शपथ में पूछा जाता है कि क्या आप ये काम \"कानून द्वारा ज़रूरी होने पर\" करेंगे। कुछ लोग धार्मिक या गहरी नैतिक वजहों से बदली हुई शपथ ले सकते हैं। यह आप पर लागू होता है या नहीं, वकील से पूछें।",
      },
    },
  },
  {
    id: "overthrow",
    term: "Overthrow (a government)",
    group: "security",
    aliases: ["overthrow", "advocate", "by force or violence", "coup", "revolution"],
    text: {
      en: {
        meaning: "To remove a government from power by force, rather than through elections or the law. \"Advocate\" means to publicly support or encourage something.",
        example: "Planning or encouraging an armed attack to take control of a government is advocating its overthrow. Voting a leader out of office, or peacefully protesting a policy, is not.",
      },
      es: {
        meaning: "Quitar a un gobierno del poder por la fuerza, en lugar de hacerlo mediante elecciones o la ley. \"Advocate\" significa apoyar o promover algo públicamente.",
        example: "Planear o alentar un ataque armado para tomar el control de un gobierno es promover su derrocamiento. Votar para sacar a un líder de su cargo, o protestar pacíficamente contra una política, no lo es.",
      },
      hi: {
        meaning: "किसी सरकार को चुनाव या कानून के बजाय ताकत के बल पर सत्ता से हटाना। \"Advocate\" का मतलब है किसी बात का खुलकर समर्थन करना या उसे बढ़ावा देना।",
        example: "सरकार पर कब्ज़ा करने के लिए हथियारबंद हमले की योजना बनाना या उसे बढ़ावा देना, सरकार गिराने का समर्थन है। वोट देकर किसी नेता को हटाना या किसी नीति का शांतिपूर्ण विरोध करना ऐसा नहीं है।",
      },
    },
  },
  {
    id: "sabotage",
    term: "Sabotage",
    group: "security",
    aliases: ["saboteur"],
    text: {
      en: {
        meaning: "Deliberately damaging or destroying property, equipment, or systems to weaken a government, military, or organization.",
        example: "Secretly damaging a power plant or cutting military communication lines to cause harm is sabotage.",
      },
      es: {
        meaning: "Dañar o destruir deliberadamente bienes, equipos o sistemas para debilitar a un gobierno, a un ejército o a una organización.",
        example: "Dañar en secreto una planta eléctrica o cortar las líneas de comunicación militar para causar daño es sabotaje.",
      },
      hi: {
        meaning: "किसी सरकार, सेना या संगठन को कमज़ोर करने के लिए जानबूझकर संपत्ति, उपकरण या व्यवस्था को नुकसान पहुँचाना या नष्ट करना (तोड़फोड़)।",
        example: "नुकसान पहुँचाने के लिए चुपके से किसी बिजलीघर को खराब करना या सेना की संचार लाइनें काटना तोड़फोड़ है।",
      },
    },
  },
  {
    id: "terrorist-organization",
    term: "Terrorist organization",
    group: "security",
    aliases: ["terrorism", "terrorist", "terrorist activity"],
    text: {
      en: {
        meaning: "A group that uses violence or threats against ordinary people to frighten them or to force a government to do something. The N-400 asks whether you have ever been a member of, or helped, such a group in any way.",
        example: "Bombing a market to pressure a government is terrorism. Giving money, supplies, or a place to stay to a group like that can count as \"support,\" even if you did not take part in violence.",
      },
      es: {
        meaning: "Un grupo que usa la violencia o las amenazas contra personas comunes para asustarlas o para obligar a un gobierno a hacer algo. El N-400 pregunta si alguna vez ha sido miembro de un grupo así o lo ha ayudado de alguna manera.",
        example: "Poner una bomba en un mercado para presionar a un gobierno es terrorismo. Dar dinero, suministros o alojamiento a un grupo así puede contar como \"apoyo\", aunque usted no haya participado en la violencia.",
      },
      hi: {
        meaning: "ऐसा समूह जो आम लोगों को डराने या सरकार को कुछ करने पर मजबूर करने के लिए उनके खिलाफ़ हिंसा या धमकी का इस्तेमाल करता है। N-400 पूछता है कि क्या आप कभी ऐसे समूह के सदस्य रहे हैं या किसी भी तरह उसकी मदद की है।",
        example: "सरकार पर दबाव डालने के लिए बाज़ार में बम धमाका करना आतंकवाद है। ऐसे समूह को पैसा, सामान या रहने की जगह देना भी \"मदद\" माना जा सकता है, भले ही आपने हिंसा में हिस्सा न लिया हो।",
      },
    },
  },
  {
    id: "totalitarian-party",
    term: "Communist or totalitarian party",
    group: "security",
    aliases: ["communist party", "totalitarian", "totalitarianism", "dictatorship"],
    text: {
      en: {
        meaning: "A totalitarian party is a political party that controls every part of life in a country and allows no opposition. A communist party is one example. The N-400 asks whether you have ever been a member of, or associated with, one.",
        example: "In some countries, membership in the ruling party was required for certain jobs or schools. You must still answer honestly; ask an attorney how your situation is treated.",
      },
      es: {
        meaning: "Un partido totalitario es un partido político que controla todos los aspectos de la vida de un país y no permite oposición. Un partido comunista es un ejemplo. El N-400 pregunta si alguna vez ha sido miembro de uno o ha estado asociado con uno.",
        example: "En algunos países, ser miembro del partido gobernante era obligatorio para ciertos trabajos o escuelas. Aun así debe responder con la verdad; pregunte a un abogado cómo se trata su situación.",
      },
      hi: {
        meaning: "सर्वसत्तावादी (totalitarian) पार्टी ऐसी राजनीतिक पार्टी है जो देश के जीवन के हर पहलू को नियंत्रित करती है और किसी विरोध की इजाज़त नहीं देती। कम्युनिस्ट पार्टी इसका एक उदाहरण है। N-400 पूछता है कि क्या आप कभी ऐसी पार्टी के सदस्य रहे हैं या उससे जुड़े रहे हैं।",
        example: "कुछ देशों में कुछ नौकरियों या स्कूलों के लिए सत्ताधारी पार्टी की सदस्यता ज़रूरी थी। फिर भी आपको सच बताना होगा; आपकी स्थिति को कैसे देखा जाएगा, यह वकील से पूछें।",
      },
    },
  },
  {
    id: "genocide",
    term: "Genocide",
    group: "security",
    aliases: ["ethnic cleansing", "mass killing"],
    text: {
      en: {
        meaning: "Acts meant to destroy, in whole or in part, a national, ethnic, racial, or religious group, such as killing its members or causing them serious harm because of who they are.",
        example: "The Holocaust, in which Nazi Germany murdered about six million Jews, and the 1994 killing of Tutsi people in Rwanda are both recognized as genocides.",
      },
      es: {
        meaning: "Actos cometidos con la intención de destruir, total o parcialmente, a un grupo nacional, étnico, racial o religioso, como matar a sus miembros o causarles daños graves por lo que son.",
        example: "El Holocausto, en el que la Alemania nazi asesinó a unos seis millones de judíos, y la matanza de tutsis en Ruanda en 1994 están reconocidos como genocidios.",
      },
      hi: {
        meaning: "किसी राष्ट्रीय, जातीय, नस्लीय या धार्मिक समूह को पूरी तरह या आंशिक रूप से खत्म करने के इरादे से किए गए काम (नरसंहार), जैसे सिर्फ़ उनकी पहचान की वजह से उनके सदस्यों को मारना या गंभीर नुकसान पहुँचाना।",
        example: "होलोकॉस्ट, जिसमें नाज़ी जर्मनी ने लगभग 60 लाख यहूदियों की हत्या की, और 1994 में रवांडा में तुत्सी लोगों का कत्लेआम, दोनों नरसंहार माने जाते हैं।",
      },
    },
  },
  {
    id: "torture",
    term: "Torture",
    group: "security",
    aliases: ["torturing"],
    text: {
      en: {
        meaning: "Deliberately causing someone severe physical or mental pain, usually by or for someone acting for a government or armed group, to punish, scare, or get information from them.",
        example: "Beating a prisoner to force a confession is torture.",
      },
      es: {
        meaning: "Causar deliberadamente a alguien un dolor físico o mental intenso, normalmente por parte de (o para) alguien que actúa en nombre de un gobierno o grupo armado, para castigarlo, asustarlo u obtener información.",
        example: "Golpear a un prisionero para obligarlo a confesar es tortura.",
      },
      hi: {
        meaning: "किसी को सज़ा देने, डराने या उससे जानकारी निकलवाने के लिए जानबूझकर गंभीर शारीरिक या मानसिक पीड़ा देना (यातना), आमतौर पर किसी सरकार या हथियारबंद समूह की ओर से।",
        example: "ज़बरदस्ती अपराध कबूल करवाने के लिए किसी कैदी को पीटना यातना है।",
      },
    },
  },
  {
    id: "persecution",
    term: "Persecution",
    group: "security",
    aliases: ["persecute"],
    text: {
      en: {
        meaning: "Seriously harming or punishing people because of their race, religion, nationality, membership in a particular social group, or political opinion. The N-400 asks if you ever took part in persecuting others.",
        example: "Arresting and beating people because they belong to a minority religion is persecution.",
      },
      es: {
        meaning: "Dañar o castigar gravemente a personas por su raza, religión, nacionalidad, pertenencia a un grupo social determinado u opinión política. El N-400 pregunta si alguna vez participó en perseguir a otras personas.",
        example: "Arrestar y golpear a personas por pertenecer a una religión minoritaria es persecución.",
      },
      hi: {
        meaning: "लोगों को उनकी नस्ल, धर्म, राष्ट्रीयता, किसी खास सामाजिक समूह की सदस्यता या राजनीतिक राय की वजह से गंभीर नुकसान पहुँचाना या सज़ा देना (उत्पीड़न)। N-400 पूछता है कि क्या आपने कभी दूसरों के उत्पीड़न में हिस्सा लिया है।",
        example: "किसी अल्पसंख्यक धर्म से होने की वजह से लोगों को गिरफ़्तार करना और पीटना उत्पीड़न है।",
      },
    },
  },
  {
    id: "armed-group",
    term: "Militia, paramilitary, guerrilla, rebel, or insurgent group",
    group: "security",
    aliases: ["militia", "paramilitary", "guerrilla", "rebel", "insurgent", "vigilante", "armed group", "self-defense unit"],
    text: {
      en: {
        meaning: "Armed groups that are not a country's official army. A militia or vigilante group is made up of armed civilians; a paramilitary group is organized like an army; guerrillas, rebels, and insurgents fight against a government.",
        example: "An armed neighborhood \"self-defense\" group, or a rebel force fighting a government, would count. The N-400 asks if you were ever part of one or helped one, in any role, even as a cook or guard.",
      },
      es: {
        meaning: "Grupos armados que no son el ejército oficial de un país. Una milicia o grupo de vigilantes está formada por civiles armados; un grupo paramilitar está organizado como un ejército; las guerrillas, los rebeldes y los insurgentes luchan contra un gobierno.",
        example: "Un grupo armado de \"autodefensa\" de un barrio, o una fuerza rebelde que combate a un gobierno, contarían. El N-400 pregunta si alguna vez formó parte de uno o lo ayudó, en cualquier función, incluso como cocinero o guardia.",
      },
      hi: {
        meaning: "ऐसे हथियारबंद समूह जो किसी देश की आधिकारिक सेना नहीं हैं। मिलिशिया या विजिलेंटे समूह हथियारबंद आम नागरिकों से बनता है; पैरामिलिट्री समूह सेना की तरह संगठित होता है; गुरिल्ला, विद्रोही और इंसर्जेंट सरकार के खिलाफ़ लड़ते हैं।",
        example: "किसी मोहल्ले का हथियारबंद \"आत्मरक्षा\" समूह, या सरकार से लड़ने वाली विद्रोही सेना, इसमें गिनी जाएगी। N-400 पूछता है कि क्या आप कभी किसी भी भूमिका में, चाहे रसोइए या पहरेदार के रूप में ही, ऐसे समूह का हिस्सा रहे या उसकी मदद की।",
      },
    },
  },
  {
    id: "child-soldier",
    term: "Recruit or use a person under 15 (child soldier)",
    group: "security",
    aliases: ["child soldier", "under 15", "under age 15"],
    text: {
      en: {
        meaning: "Bringing a child under age 15 into an armed group, or using a child to fight or help in fighting (for example as a messenger, guard, or spy).",
        example: "An armed group that takes 13-year-olds from a village to carry supplies to fighters is using child soldiers.",
      },
      es: {
        meaning: "Reclutar a un niño menor de 15 años para un grupo armado, o usar a un niño para combatir o ayudar en el combate (por ejemplo, como mensajero, guardia o espía).",
        example: "Un grupo armado que se lleva a niños de 13 años de una aldea para cargar suministros a los combatientes está usando niños soldados.",
      },
      hi: {
        meaning: "15 साल से कम उम्र के बच्चे को किसी हथियारबंद समूह में शामिल करना, या बच्चे से लड़ाई करवाना या लड़ाई में मदद करवाना (जैसे संदेशवाहक, पहरेदार या जासूस के रूप में)।",
        example: "लड़ाकों तक सामान पहुँचाने के लिए गाँव से 13 साल के बच्चों को ले जाने वाला हथियारबंद समूह बाल सैनिकों का इस्तेमाल कर रहा है।",
      },
    },
  },
  {
    id: "arrested-cited-detained",
    term: "Arrested, cited, or detained",
    group: "conduct",
    aliases: ["arrest", "citation", "cited", "detained", "ticket", "expunged", "sealed record"],
    text: {
      en: {
        meaning: "Arrested: taken into custody by police. Cited: given a ticket or written notice to appear in court. Detained: held by police or officials, even briefly, even if never charged.",
        example: "Getting a ticket for driving without a license is a citation. The N-400 asks about incidents even if the record was sealed, expunged, or cleared, and even if it happened in another country. If you're unsure whether to list something, ask an attorney.",
      },
      es: {
        meaning: "Arrested (arrestado): llevado bajo custodia por la policía. Cited (citado): recibir una multa o un aviso por escrito para presentarse ante un tribunal. Detained (detenido): retenido por la policía u otras autoridades, aunque sea brevemente y aunque nunca le hayan acusado.",
        example: "Recibir una multa por manejar sin licencia es una citación. El N-400 pregunta por estos incidentes aunque el registro haya sido sellado, borrado o eliminado, e incluso si ocurrieron en otro país. Si no está seguro de si debe incluir algo, consulte a un abogado.",
      },
      hi: {
        meaning: "Arrested (गिरफ़्तार): पुलिस द्वारा हिरासत में लिया जाना। Cited (चालान): टिकट या अदालत में पेश होने का लिखित नोटिस मिलना। Detained (रोका गया): पुलिस या अधिकारियों द्वारा रोके रखा जाना, चाहे थोड़ी देर के लिए ही और भले ही कभी आरोप न लगा हो।",
        example: "बिना लाइसेंस गाड़ी चलाने पर टिकट मिलना एक citation है। N-400 इन घटनाओं के बारे में पूछता है, भले ही रिकॉर्ड सील, मिटाया (expunged) या साफ़ कर दिया गया हो, और भले ही यह किसी दूसरे देश में हुआ हो। कुछ लिखना है या नहीं, इस पर शक हो तो वकील से पूछें।",
      },
    },
  },
  {
    id: "habitual-drunkard",
    term: "Habitual drunkard",
    group: "conduct",
    aliases: ["drunkard", "alcoholic", "alcohol"],
    text: {
      en: {
        meaning: "A person who regularly drinks so much alcohol that they are often drunk, so often that it is a pattern in their life.",
        example: "Having a glass of wine at dinner does not make someone a habitual drunkard. Being drunk most days for years might.",
      },
      es: {
        meaning: "Una persona que bebe tanto alcohol con regularidad que a menudo está borracha, con tanta frecuencia que se ha vuelto un patrón en su vida.",
        example: "Tomar una copa de vino en la cena no convierte a nadie en un borracho habitual. Estar borracho casi todos los días durante años podría hacerlo.",
      },
      hi: {
        meaning: "ऐसा व्यक्ति जो नियमित रूप से इतनी शराब पीता है कि वह अक्सर नशे में रहता है, इतनी बार कि यह उसकी ज़िंदगी का ढर्रा बन गया हो (आदतन शराबी)।",
        example: "रात के खाने के साथ एक गिलास वाइन पीने से कोई आदतन शराबी नहीं बन जाता। सालों तक लगभग रोज़ नशे में रहना ऐसा माना जा सकता है।",
      },
    },
  },
  {
    id: "prostitution",
    term: "Prostitution",
    group: "conduct",
    aliases: ["prostitute", "procure", "sex work"],
    text: {
      en: {
        meaning: "Having sex in exchange for money or other payment. The N-400 also asks about \"procuring\": finding or arranging people for prostitution, or receiving money from it.",
        example: "Running a business that arranges paid sex for customers would be procuring prostitution.",
      },
      es: {
        meaning: "Tener relaciones sexuales a cambio de dinero u otro pago. El N-400 también pregunta por \"procuring\": conseguir o arreglar personas para la prostitución, o recibir dinero de ella.",
        example: "Administrar un negocio que organiza sexo pagado para clientes sería proxenetismo.",
      },
      hi: {
        meaning: "पैसे या किसी और भुगतान के बदले यौन संबंध बनाना (वेश्यावृत्ति)। N-400 \"procuring\" के बारे में भी पूछता है: वेश्यावृत्ति के लिए लोगों को ढूँढना या उनका इंतज़ाम करना, या उससे पैसा लेना।",
        example: "ग्राहकों के लिए पैसे के बदले यौन संबंध का इंतज़ाम करने वाला कारोबार चलाना procuring माना जाएगा।",
      },
    },
  },
  {
    id: "controlled-substance",
    term: "Controlled substance",
    group: "conduct",
    aliases: ["drugs", "narcotics", "marijuana", "cannabis", "trafficking"],
    text: {
      en: {
        meaning: "A drug or chemical whose making, possession, or sale is regulated by U.S. federal law, such as cocaine, heroin, methamphetamine, and many prescription drugs used without a prescription. Marijuana is still a controlled substance under federal law, even in states where it is legal.",
        example: "Buying marijuana legally at a store in your state can still matter for immigration, because immigration follows federal law. Ask an attorney before your interview if this applies to you.",
      },
      es: {
        meaning: "Una droga o sustancia química cuya fabricación, posesión o venta está regulada por la ley federal de EE. UU., como la cocaína, la heroína, la metanfetamina y muchos medicamentos de receta usados sin receta. La marihuana sigue siendo una sustancia controlada según la ley federal, incluso en los estados donde es legal.",
        example: "Comprar marihuana legalmente en una tienda de su estado aún puede afectar su caso migratorio, porque la inmigración sigue la ley federal. Consulte a un abogado antes de su entrevista si esto le aplica.",
      },
      hi: {
        meaning: "ऐसी ड्रग या रसायन जिसका बनाना, रखना या बेचना अमेरिकी संघीय (federal) कानून के तहत नियंत्रित है, जैसे कोकीन, हेरोइन, मेथामफ़ेटामाइन, और बिना पर्चे के इस्तेमाल की गई कई डॉक्टरी दवाएँ। संघीय कानून के तहत मारिजुआना अब भी नियंत्रित पदार्थ है, उन राज्यों में भी जहाँ यह कानूनी है।",
        example: "अपने राज्य में किसी दुकान से कानूनी तौर पर मारिजुआना खरीदना भी इमिग्रेशन में मायने रख सकता है, क्योंकि इमिग्रेशन संघीय कानून पर चलता है। अगर यह आप पर लागू होता है, तो इंटरव्यू से पहले वकील से पूछें।",
      },
    },
  },
  {
    id: "smuggling",
    term: "Smuggling",
    group: "conduct",
    aliases: ["smuggle", "help someone enter illegally", "alien smuggling"],
    text: {
      en: {
        meaning: "Secretly moving goods or people across a border against the law. The N-400 asks whether you ever helped anyone enter, or try to enter, the U.S. illegally.",
        example: "Driving someone across the border hidden in your car, or paying a smuggler to bring a relative in, could count. Ask an attorney if anything like this happened, even long ago.",
      },
      es: {
        meaning: "Mover en secreto mercancías o personas a través de una frontera en contra de la ley. El N-400 pregunta si alguna vez ayudó a alguien a entrar, o intentar entrar, a EE. UU. ilegalmente.",
        example: "Cruzar la frontera con alguien escondido en su auto, o pagar a un traficante para traer a un familiar, podría contar. Consulte a un abogado si ocurrió algo así, aunque haya sido hace mucho tiempo.",
      },
      hi: {
        meaning: "कानून के खिलाफ़ चोरी-छिपे सामान या लोगों को सीमा पार ले जाना (तस्करी)। N-400 पूछता है कि क्या आपने कभी किसी को अमेरिका में गैरकानूनी तरीके से घुसने या घुसने की कोशिश करने में मदद की है।",
        example: "किसी को अपनी गाड़ी में छिपाकर सीमा पार कराना, या किसी रिश्तेदार को लाने के लिए तस्कर को पैसे देना, इसमें गिना जा सकता है। ऐसा कुछ हुआ हो, चाहे बहुत पहले, तो वकील से पूछें।",
      },
    },
  },
  {
    id: "polygamy",
    term: "Polygamy",
    group: "conduct",
    aliases: ["polygamist", "bigamy", "more than one spouse", "multiple wives", "multiple husbands"],
    text: {
      en: {
        meaning: "Being married to more than one person at the same time.",
        example: "A man legally married to two wives at once, even in a country where that is allowed, is practicing polygamy.",
      },
      es: {
        meaning: "Estar casado con más de una persona al mismo tiempo.",
        example: "Un hombre casado legalmente con dos esposas a la vez, incluso en un país donde eso está permitido, practica la poligamia.",
      },
      hi: {
        meaning: "एक ही समय में एक से ज़्यादा लोगों से शादीशुदा होना (बहुविवाह)।",
        example: "एक ही समय में दो पत्नियों से कानूनी रूप से शादीशुदा पुरुष बहुविवाह कर रहा है, भले ही उसके देश में इसकी इजाज़त हो।",
      },
    },
  },
  {
    id: "false-claim-citizenship",
    term: "Claimed to be a U.S. citizen",
    group: "immigration",
    aliases: ["false claim", "claim citizenship", "citizen box", "I-9", "voter registration", "voted"],
    text: {
      en: {
        meaning: "Saying, writing, or checking a box saying you are a U.S. citizen when you were not. The N-400 also asks if you ever registered to vote or voted in a U.S. election.",
        example: "Checking \"U.S. citizen\" on a job form or a voter registration form before you were a citizen would count. This can be serious; talk to an attorney before applying if it happened.",
      },
      es: {
        meaning: "Decir, escribir o marcar una casilla indicando que es ciudadano estadounidense cuando no lo era. El N-400 también pregunta si alguna vez se registró para votar o votó en una elección de EE. UU.",
        example: "Marcar \"ciudadano estadounidense\" en un formulario de empleo o de registro de votantes antes de ser ciudadano contaría. Esto puede ser grave; si ocurrió, hable con un abogado antes de presentar su solicitud.",
      },
      hi: {
        meaning: "अमेरिकी नागरिक न होते हुए भी कहना, लिखना या किसी बॉक्स पर निशान लगाना कि आप अमेरिकी नागरिक हैं। N-400 यह भी पूछता है कि क्या आपने कभी अमेरिका के किसी चुनाव में वोट देने के लिए रजिस्टर किया या वोट दिया।",
        example: "नागरिक बनने से पहले नौकरी के फ़ॉर्म या वोटर रजिस्ट्रेशन फ़ॉर्म पर \"U.S. citizen\" पर निशान लगाना इसमें गिना जाएगा। यह गंभीर हो सकता है; अगर ऐसा हुआ है, तो आवेदन से पहले वकील से बात करें।",
      },
    },
  },
  {
    id: "removal",
    term: "Removed, deported, or in removal proceedings",
    group: "immigration",
    aliases: ["deported", "deportation", "removal", "removal proceedings", "exclusion", "immigration court"],
    text: {
      en: {
        meaning: "Removal (also called deportation) is when the U.S. government formally sends someone out of the country. \"Removal proceedings\" means a case in immigration court about whether a person can stay.",
        example: "If you ever received a Notice to Appear in immigration court, you have been in removal proceedings, even if the case ended in your favor.",
      },
      es: {
        meaning: "La remoción (también llamada deportación) es cuando el gobierno de EE. UU. saca formalmente a alguien del país. \"Removal proceedings\" (procedimientos de remoción) significa un caso en la corte de inmigración sobre si una persona puede quedarse.",
        example: "Si alguna vez recibió una Notificación de Comparecencia (Notice to Appear) ante la corte de inmigración, ha estado en procedimientos de remoción, aunque el caso terminara a su favor.",
      },
      hi: {
        meaning: "Removal (जिसे deportation भी कहते हैं) तब होता है जब अमेरिकी सरकार औपचारिक रूप से किसी को देश से बाहर भेजती है। \"Removal proceedings\" का मतलब है इमिग्रेशन कोर्ट में चल रहा मामला कि कोई व्यक्ति देश में रह सकता है या नहीं।",
        example: "अगर आपको कभी इमिग्रेशन कोर्ट से Notice to Appear मिला है, तो आप removal proceedings में रहे हैं, भले ही फ़ैसला आपके पक्ष में आया हो।",
      },
    },
  },
  {
    id: "good-moral-character",
    term: "Good moral character",
    group: "immigration",
    aliases: ["GMC", "moral character", "statutory period"],
    text: {
      en: {
        meaning: "A legal requirement for citizenship: during the required period before applying (usually the last 5 years, or 3 if married to a U.S. citizen) and up to your oath ceremony, you must have behaved the way the law expects of a responsible member of the community. Many of the \"Have you ever\" questions check this.",
        example: "Paying taxes, supporting your children, and obeying the law help show good moral character. Lying to the officer can count against it, which is one more reason to always tell the truth.",
      },
      es: {
        meaning: "Un requisito legal para la ciudadanía: durante el período exigido antes de solicitar (normalmente los últimos 5 años, o 3 si está casado con un ciudadano estadounidense) y hasta su ceremonia de juramento, debe haberse comportado como la ley espera de un miembro responsable de la comunidad. Muchas de las preguntas de \"¿Alguna vez ha...?\" verifican esto.",
        example: "Pagar impuestos, mantener a sus hijos y obedecer la ley ayudan a demostrar buen carácter moral. Mentirle al oficial puede contar en su contra; es una razón más para decir siempre la verdad.",
      },
      hi: {
        meaning: "नागरिकता के लिए एक कानूनी शर्त: आवेदन से पहले की ज़रूरी अवधि में (आमतौर पर पिछले 5 साल, या अमेरिकी नागरिक से शादीशुदा हों तो 3 साल) और शपथ समारोह तक, आपका आचरण वैसा होना चाहिए जैसा कानून समाज के एक ज़िम्मेदार सदस्य से उम्मीद करता है (अच्छा नैतिक चरित्र)। \"क्या आपने कभी...\" वाले कई प्रश्न यही जाँचते हैं।",
        example: "टैक्स भरना, अपने बच्चों का पालन-पोषण करना और कानून मानना अच्छा नैतिक चरित्र दिखाने में मदद करते हैं। अधिकारी से झूठ बोलना आपके खिलाफ़ जा सकता है, इसलिए हमेशा सच बोलें।",
      },
    },
  },
  {
    id: "selective-service",
    term: "Selective Service",
    group: "military",
    aliases: ["draft", "register for the draft", "SSS"],
    text: {
      en: {
        meaning: "The U.S. system that keeps a list of men who could be called into the military if Congress ever brings back a draft. Most men living in the U.S. must register between ages 18 and 25, including green card holders.",
        example: "A man who moved to the U.S. at 20 with a green card generally had to register. The N-400 asks if you did. If you're over 26 and never registered, ask an attorney.",
      },
      es: {
        meaning: "El sistema de EE. UU. que mantiene una lista de hombres que podrían ser llamados al ejército si el Congreso alguna vez restablece el servicio militar obligatorio. La mayoría de los hombres que viven en EE. UU. deben registrarse entre los 18 y 25 años, incluidos los residentes permanentes.",
        example: "Un hombre que se mudó a EE. UU. a los 20 años con tarjeta verde generalmente tenía que registrarse. El N-400 pregunta si lo hizo. Si tiene más de 26 años y nunca se registró, consulte a un abogado.",
      },
      hi: {
        meaning: "अमेरिका की वह व्यवस्था जो उन पुरुषों की सूची रखती है जिन्हें कांग्रेस द्वारा कभी अनिवार्य सैन्य भर्ती (draft) वापस लाने पर सेना में बुलाया जा सकता है। अमेरिका में रहने वाले ज़्यादातर पुरुषों को, ग्रीन कार्ड धारकों सहित, 18 से 25 साल की उम्र के बीच रजिस्टर करना होता है।",
        example: "जो पुरुष 20 साल की उम्र में ग्रीन कार्ड के साथ अमेरिका आया, उसे आमतौर पर रजिस्टर करना था। N-400 पूछता है कि क्या आपने किया। अगर आपकी उम्र 26 से ज़्यादा है और आपने कभी रजिस्टर नहीं किया, तो वकील से पूछें।",
      },
    },
  },
  {
    id: "desert",
    term: "Desert (the military)",
    group: "military",
    aliases: ["deserter", "desertion", "AWOL"],
    text: {
      en: {
        meaning: "To leave military service without permission and with no plan to return.",
        example: "A soldier who leaves their base during a war and never goes back has deserted. (The word is spelled like \"desert,\" the dry land, but it means abandoning.)",
      },
      es: {
        meaning: "Abandonar el servicio militar sin permiso y sin intención de regresar.",
        example: "Un soldado que deja su base durante una guerra y nunca regresa ha desertado. (En inglés, la palabra se escribe igual que \"desert\", el desierto, pero significa abandonar.)",
      },
      hi: {
        meaning: "बिना इजाज़त और वापस न लौटने के इरादे से सैन्य सेवा छोड़ देना।",
        example: "युद्ध के दौरान अपना ठिकाना छोड़कर कभी वापस न लौटने वाला सैनिक भगोड़ा (deserter) है। (अंग्रेज़ी में यह शब्द \"desert\" यानी रेगिस्तान जैसा लिखा जाता है, पर इसका मतलब छोड़कर भाग जाना है।)",
      },
    },
  },
];

// Merge languages kept in their own files.
const perLocale: Partial<Record<Locale, GlossaryLocale>> = { "zh-Hans": zhHans, pl };
for (const [code, tr] of Object.entries(perLocale) as [Locale, GlossaryLocale][]) {
  glossaryTranslationStatus[code] = tr.status;
  for (const [g, name] of Object.entries(tr.groups)) glossaryGroups[g as GlossaryEntry["group"]][code] = name;
  for (const entry of glossary) {
    const text = tr.terms[entry.id];
    if (text) entry.text[code] = text;
  }
}
