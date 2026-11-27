import type { Locale } from "@/i18n/config";
import type { ReactNode } from "react";

// Every diagram keeps its labels next to its drawing, per locale, falling back
// to English. Facts in labels must match the topic text they illustrate.
type L<T> = Partial<Record<Locale, T>> & { en: T };
const pick = <T,>(labels: L<T>, locale: Locale): T => labels[locale] ?? labels.en;

function Figure({ title, caption, children }: { title: string; caption?: string; children: ReactNode }) {
  return (
    <figure className="diagram" aria-label={title}>
      {children}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

// ---------------------------------------------------------------------------
function GreatCompromise({ locale }: { locale: Locale }) {
  const t = pick(
    {
      en: { title: "The Great Compromise", big: "Large states' plan", bigSub: "votes by population", small: "Small states' plan", smallSub: "one state, one vote", house: "House", houseSub: "by population", senate: "Senate", senateSub: "2 per state", law: "A bill must pass both", bigState: "Large state", smallState: "Small state" },
      es: { title: "El Gran Compromiso", big: "Plan de estados grandes", bigSub: "votos según población", small: "Plan de estados pequeños", smallSub: "un estado, un voto", house: "Cámara", houseSub: "según población", senate: "Senado", senateSub: "2 por estado", law: "Un proyecto debe aprobarse en ambos", bigState: "Estado grande", smallState: "Estado pequeño" },
      hi: { title: "महान समझौता", big: "बड़े राज्यों की योजना", bigSub: "जनसंख्या के हिसाब से वोट", small: "छोटे राज्यों की योजना", smallSub: "एक राज्य, एक वोट", house: "हाउस", houseSub: "जनसंख्या के हिसाब से", senate: "सीनेट", senateSub: "हर राज्य से 2", law: "बिल दोनों में पास होना चाहिए", bigState: "बड़ा राज्य", smallState: "छोटा राज्य" },
      "zh-Hans": { title: "大妥协", big: "大州方案", bigSub: "按人口分配票数", small: "小州方案", smallSub: "一州一票", house: "众议院", houseSub: "按人口", senate: "参议院", senateSub: "每州 2 名", law: "法案必须两院都通过", bigState: "大州", smallState: "小州" },
      pl: { title: "Wielki Kompromis", big: "Plan dużych stanów", bigSub: "głosy według liczby ludności", small: "Plan małych stanów", smallSub: "jeden stan, jeden głos", house: "Izba", houseSub: "według liczby ludności", senate: "Senat", senateSub: "2 na stan", law: "Ustawa musi przejść w obu", bigState: "Duży stan", smallState: "Mały stan" },
    },
    locale,
  );
  const dots = (n: number, x: number, y: number, cls: string) =>
    Array.from({ length: n }, (_, i) => <circle key={i} cx={x + (i % 6) * 13} cy={y + Math.floor(i / 6) * 13} r={5} className={cls} />);
  return (
    <Figure title={t.title}>
      <svg viewBox="0 0 640 330" role="img" aria-label={t.title}>
        <rect x="10" y="10" width="290" height="80" rx="12" className="fill-a" />
        <text x="155" y="42" className="lbl strong" textAnchor="middle">{t.big}</text>
        <text x="155" y="68" className="lbl" textAnchor="middle">{t.bigSub}</text>
        <rect x="340" y="10" width="290" height="80" rx="12" className="fill-b" />
        <text x="485" y="42" className="lbl strong" textAnchor="middle">{t.small}</text>
        <text x="485" y="68" className="lbl" textAnchor="middle">{t.smallSub}</text>
        <path d="M155 92 L155 120" className="arrow" markerEnd="url(#ah)" />
        <path d="M485 92 L485 120" className="arrow" markerEnd="url(#ah)" />
        <defs>
          <marker id="ah" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" className="arrowhead" />
          </marker>
        </defs>
        {/* House */}
        <rect x="10" y="125" width="290" height="140" rx="12" className="panel" />
        <text x="155" y="152" className="lbl strong" textAnchor="middle">{t.house}: {t.houseSub}</text>
        <text x="30" y="182" className="lbl small">{t.bigState}</text>
        {dots(12, 140, 172, "dot-a")}
        <text x="30" y="232" className="lbl small">{t.smallState}</text>
        {dots(1, 140, 228, "dot-b")}
        {/* Senate */}
        <rect x="340" y="125" width="290" height="140" rx="12" className="panel" />
        <text x="485" y="152" className="lbl strong" textAnchor="middle">{t.senate}: {t.senateSub}</text>
        <text x="360" y="182" className="lbl small">{t.bigState}</text>
        {dots(2, 480, 178, "dot-a")}
        <text x="360" y="232" className="lbl small">{t.smallState}</text>
        {dots(2, 480, 228, "dot-b")}
        <rect x="170" y="282" width="300" height="38" rx="19" className="fill-c" />
        <text x="320" y="306" className="lbl strong" textAnchor="middle">{t.law}</text>
      </svg>
    </Figure>
  );
}

// ---------------------------------------------------------------------------
function ThreeBranches({ locale }: { locale: Locale }) {
  const t = pick(
    {
      en: { title: "Three branches and their checks", leg: "Legislative", legWho: "Congress", legDo: "makes laws", exe: "Executive", exeWho: "President", exeDo: "enforces laws", jud: "Judicial", judWho: "Courts", judDo: "explains laws", c1: ["can veto", "bills"], c2: ["can override a veto;", "can impeach"], c3: "appoints judges", c4: ["Senate approves", "judges"], c5: ["can rule laws", "unconstitutional"], c6: "can rule the President's actions unconstitutional" },
      es: { title: "Tres poderes y sus controles", leg: "Legislativo", legWho: "Congreso", legDo: "hace las leyes", exe: "Ejecutivo", exeWho: "Presidente", exeDo: "hace cumplir las leyes", jud: "Judicial", judWho: "Tribunales", judDo: "explica las leyes", c1: ["puede vetar", "proyectos"], c2: ["anula vetos;", "juicio político"], c3: "nombra jueces", c4: ["el Senado", "aprueba jueces"], c5: ["declara leyes", "inconstitucionales"], c6: "declara inconstitucionales los actos del Presidente" },
      hi: { title: "तीन शाखाएँ और उनके नियंत्रण", leg: "विधायिका", legWho: "कांग्रेस", legDo: "कानून बनाती है", exe: "कार्यपालिका", exeWho: "राष्ट्रपति", exeDo: "कानून लागू करते हैं", jud: "न्यायपालिका", judWho: "अदालतें", judDo: "कानून की व्याख्या करती हैं", c1: ["बिल वीटो", "कर सकते हैं"], c2: ["वीटो पलट सकती है;", "महाभियोग"], c3: "जजों को नियुक्त करते हैं", c4: ["सीनेट जजों को", "मंज़ूरी देती है"], c5: ["कानून असंवैधानिक", "ठहरा सकती हैं"], c6: "राष्ट्रपति के कार्य असंवैधानिक ठहरा सकती हैं" },
      "zh-Hans": { title: "三个分支及其相互制衡", leg: "立法", legWho: "国会", legDo: "制定法律", exe: "行政", exeWho: "总统", exeDo: "执行法律", jud: "司法", judWho: "法院", judDo: "解释法律", c1: ["可以否决", "法案"], c2: ["可以推翻否决；", "可以弹劾"], c3: "任命法官", c4: ["参议院", "批准法官"], c5: ["可以裁定法律", "违宪"], c6: "可以裁定总统的行为违宪" },
      pl: { title: "Trzy władze i wzajemna kontrola", leg: "Ustawodawcza", legWho: "Kongres", legDo: "stanowi prawo", exe: "Wykonawcza", exeWho: "Prezydent", exeDo: "wykonuje prawo", jud: "Sądownicza", judWho: "Sądy", judDo: "wyjaśnia prawo", c1: ["może zawetować", "ustawy"], c2: ["może odrzucić weto;", "impeachment"], c3: "mianuje sędziów", c4: ["Senat zatwierdza", "sędziów"], c5: ["może uznać ustawy", "za niekonstytucyjne"], c6: "może uznać działania Prezydenta za niekonstytucyjne" },
    },
    locale,
  );
  const two = (lines: string[], x: number, y: number, anchor: "start" | "middle" | "end") => (
    <text x={x} y={y} className="lbl small" textAnchor={anchor}>
      {lines.map((l, i) => (
        <tspan key={i} x={x} dy={i ? 16 : 0}>
          {l}
        </tspan>
      ))}
    </text>
  );
  const box = (x: number, y: number, cls: string, a: string, b: string, c: string) => (
    <g>
      <rect x={x} y={y} width="190" height="90" rx="12" className={cls} />
      <text x={x + 95} y={y + 28} className="lbl strong" textAnchor="middle">{a}</text>
      <text x={x + 95} y={y + 52} className="lbl" textAnchor="middle">{b}</text>
      <text x={x + 95} y={y + 74} className="lbl small" textAnchor="middle">{c}</text>
    </g>
  );
  return (
    <Figure title={t.title}>
      <svg viewBox="0 0 720 390" role="img" aria-label={t.title}>
        <defs>
          <marker id="ah2" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" className="arrowhead" />
          </marker>
        </defs>
        {box(265, 10, "fill-a", t.leg, t.legWho, t.legDo)}
        {box(20, 260, "fill-b", t.exe, t.exeWho, t.exeDo)}
        {box(510, 260, "fill-c", t.jud, t.judWho, t.judDo)}
        {/* Executive vetoes (outer-left arrow), Congress overrides/impeaches (inner arrow) */}
        <path d="M90 258 L268 70" className="arrow" markerEnd="url(#ah2)" />
        {two(t.c1, 140, 150, "end")}
        <path d="M300 102 L170 258" className="arrow" markerEnd="url(#ah2)" />
        {two(t.c2, 236, 200, "start")}
        {/* Senate approves judges (inner arrow), courts strike down laws (outer-right dashed) */}
        <path d="M420 102 L550 258" className="arrow" markerEnd="url(#ah2)" />
        {two(t.c4, 484, 200, "end")}
        <path d="M630 258 L452 70" className="arrow dashed" markerEnd="url(#ah2)" />
        {two(t.c5, 580, 150, "start")}
        {/* Bottom: President appoints judges; courts check executive actions */}
        <path d="M212 290 L508 290" className="arrow" markerEnd="url(#ah2)" />
        <text x="360" y="281" className="lbl small" textAnchor="middle">{t.c3}</text>
        <path d="M508 330 L212 330" className="arrow dashed" markerEnd="url(#ah2)" />
        <text x="360" y="352" className="lbl small" textAnchor="middle">{t.c6}</text>
      </svg>
    </Figure>
  );
}

// ---------------------------------------------------------------------------
function Federalism({ locale }: { locale: Locale }) {
  const t = pick(
    {
      en: { title: "Who has which powers", fed: "Federal only", state: "States only", both: "Both", fedItems: ["Print money", "Declare war", "Make treaties", "Foreign policy", "Create an army"], stateItems: ["Schools", "Police", "Fire departments", "Driver's licenses", "Zoning"], bothItems: ["Collect taxes", "Borrow money", "Make laws", "Run courts"], note: "Not given to the federal government? It belongs to the states or the people (10th Amendment)." },
      es: { title: "Quién tiene qué poderes", fed: "Solo federal", state: "Solo estados", both: "Ambos", fedItems: ["Imprimir dinero", "Declarar la guerra", "Hacer tratados", "Política exterior", "Crear un ejército"], stateItems: ["Escuelas", "Policía", "Bomberos", "Licencias de manejo", "Zonificación"], bothItems: ["Cobrar impuestos", "Pedir préstamos", "Hacer leyes", "Tener tribunales"], note: "¿No se le dio al gobierno federal? Pertenece a los estados o al pueblo (Décima Enmienda)." },
      hi: { title: "किसके पास कौन-सी शक्तियाँ हैं", fed: "सिर्फ़ संघीय", state: "सिर्फ़ राज्य", both: "दोनों", fedItems: ["नोट छापना", "युद्ध की घोषणा", "संधियाँ करना", "विदेश नीति", "सेना बनाना"], stateItems: ["स्कूल", "पुलिस", "दमकल विभाग", "ड्राइविंग लाइसेंस", "ज़ोनिंग"], bothItems: ["टैक्स वसूलना", "कर्ज़ लेना", "कानून बनाना", "अदालतें चलाना"], note: "संघीय सरकार को नहीं दी गई शक्ति? वह राज्यों या जनता की है (10वाँ संशोधन)।" },
      "zh-Hans": { title: "谁拥有哪些权力", fed: "仅联邦", state: "仅州", both: "两者都有", fedItems: ["印制货币", "宣战", "缔结条约", "外交政策", "建立军队"], stateItems: ["学校", "警察", "消防部门", "驾照", "土地分区"], bothItems: ["征税", "借款", "制定法律", "设立法院"], note: "没有授予联邦政府的权力？它属于各州或人民（第十修正案）。" },
      pl: { title: "Kto ma jakie uprawnienia", fed: "Tylko federalne", state: "Tylko stany", both: "Oba", fedItems: ["Drukowanie pieniędzy", "Wypowiadanie wojny", "Zawieranie traktatów", "Polityka zagraniczna", "Tworzenie armii"], stateItems: ["Szkoły", "Policja", "Straż pożarna", "Prawa jazdy", "Planowanie przestrzenne"], bothItems: ["Pobieranie podatków", "Zaciąganie pożyczek", "Stanowienie prawa", "Prowadzenie sądów"], note: "Nie przyznano rządowi federalnemu? Należy do stanów lub do ludzi (10. poprawka)." },
    },
    locale,
  );
  const list = (items: string[], x: number, y: number, anchor: "start" | "middle" | "end" = "middle") =>
    items.map((s, i) => (
      <text key={s} x={x} y={y + i * 24} className="lbl small" textAnchor={anchor}>
        {s}
      </text>
    ));
  return (
    <Figure title={t.title} caption={t.note}>
      <svg viewBox="0 0 640 300" role="img" aria-label={t.title}>
        <circle cx="230" cy="150" r="140" className="venn-a" />
        <circle cx="410" cy="150" r="140" className="venn-b" />
        <text x="160" y="48" className="lbl strong" textAnchor="middle">{t.fed}</text>
        {list(t.fedItems, 160, 90)}
        <text x="480" y="48" className="lbl strong" textAnchor="middle">{t.state}</text>
        {list(t.stateItems, 480, 90)}
        <text x="320" y="96" className="lbl strong" textAnchor="middle">{t.both}</text>
        {list(t.bothItems, 320, 132)}
      </svg>
    </Figure>
  );
}

// ---------------------------------------------------------------------------
function HouseVsSenate({ locale }: { locale: Locale }) {
  const t = pick(
    {
      en: { title: "House vs. Senate", rows: ["Members", "Based on", "Term", "Represents", "Designed to be"], house: ["435 (voting)", "Population", "2 years", "A district", "Quick to follow public opinion"], senate: ["100", "2 per state", "6 years", "A whole state", "Steady and long-term"], h: "House", s: "Senate" },
      es: { title: "Cámara vs. Senado", rows: ["Miembros", "Según", "Mandato", "Representa a", "Diseñado para ser"], house: ["435 (con voto)", "Población", "2 años", "Un distrito", "Rápido en seguir la opinión pública"], senate: ["100", "2 por estado", "6 años", "Todo un estado", "Estable y a largo plazo"], h: "Cámara", s: "Senado" },
      hi: { title: "हाउस बनाम सीनेट", rows: ["सदस्य", "आधार", "कार्यकाल", "प्रतिनिधित्व", "मकसद"], house: ["435 (वोट वाले)", "जनसंख्या", "2 साल", "एक ज़िला", "जनता की राय जल्दी अपनाना"], senate: ["100", "हर राज्य से 2", "6 साल", "पूरा राज्य", "स्थिर और दूरगामी"], h: "हाउस", s: "सीनेट" },
      "zh-Hans": { title: "众议院与参议院", rows: ["议员人数", "依据", "任期", "代表", "设计目的"], house: ["435（有表决权）", "人口", "2 年", "一个选区", "迅速反映民意"], senate: ["100", "每州 2 名", "6 年", "整个州", "稳定、着眼长远"], h: "众议院", s: "参议院" },
      pl: { title: "Izba a Senat", rows: ["Członkowie", "Podstawa", "Kadencja", "Reprezentuje", "Ma być"], house: ["435 (z prawem głosu)", "Liczba ludności", "2 lata", "Okręg", "Szybko reagująca na opinię publiczną"], senate: ["100", "2 na stan", "6 lat", "Cały stan", "Stabilny i długofalowy"], h: "Izba", s: "Senat" },
    },
    locale,
  );
  return (
    <Figure title={t.title}>
      <div className="compare">
        <div className="compare-head" />
        <div className="compare-head a">{t.h}</div>
        <div className="compare-head b">{t.s}</div>
        {t.rows.map((r, i) => (
          <div key={r} className="compare-row">
            <div className="compare-label">{r}</div>
            <div>{t.house[i]}</div>
            <div>{t.senate[i]}</div>
          </div>
        ))}
      </div>
    </Figure>
  );
}

// ---------------------------------------------------------------------------
function FoundingTimeline({ locale }: { locale: Locale }) {
  const t = pick(
    {
      en: { title: "From colonies to Constitution", events: [["1765", "Stamp Act"], ["1773", "Boston Tea Party"], ["1775", "War begins"], ["1776", "Declaration of Independence"], ["1781", "Articles of Confederation"], ["1787", "Constitution written"], ["1788", "Constitution ratified"], ["1791", "Bill of Rights"]] },
      es: { title: "De colonias a Constitución", events: [["1765", "Ley del Timbre"], ["1773", "Motín del Té"], ["1775", "Comienza la guerra"], ["1776", "Declaración de Independencia"], ["1781", "Artículos de la Confederación"], ["1787", "Se redacta la Constitución"], ["1788", "Se ratifica la Constitución"], ["1791", "Carta de Derechos"]] },
      hi: { title: "उपनिवेशों से संविधान तक", events: [["1765", "स्टाम्प एक्ट"], ["1773", "बोस्टन टी पार्टी"], ["1775", "युद्ध शुरू"], ["1776", "स्वतंत्रता की घोषणा"], ["1781", "आर्टिकल्स ऑफ़ कॉन्फ़ेडरेशन"], ["1787", "संविधान लिखा गया"], ["1788", "संविधान अनुमोदित"], ["1791", "बिल ऑफ़ राइट्स"]] },
      "zh-Hans": { title: "从殖民地到宪法", events: [["1765", "印花税法"], ["1773", "波士顿倾茶事件"], ["1775", "战争爆发"], ["1776", "独立宣言"], ["1781", "邦联条例"], ["1787", "起草宪法"], ["1788", "宪法获批准"], ["1791", "权利法案"]] },
      pl: { title: "Od kolonii do Konstytucji", events: [["1765", "Ustawa stemplowa"], ["1773", "Bostońska herbatka"], ["1775", "Początek wojny"], ["1776", "Deklaracja Niepodległości"], ["1781", "Artykuły Konfederacji"], ["1787", "Spisanie Konstytucji"], ["1788", "Ratyfikacja Konstytucji"], ["1791", "Karta Praw"]] },
    },
    locale,
  );
  return (
    <Figure title={t.title}>
      <ol className="timeline">
        {t.events.map(([y, e]) => (
          <li key={y}>
            <span className="year">{y}</span>
            <span>{e}</span>
          </li>
        ))}
      </ol>
    </Figure>
  );
}

// ---------------------------------------------------------------------------
// Simple vertical timelines. Years and events must match the topic text.
type Events = [string, string][];
function Timeline({ title, events }: { title: string; events: Events }) {
  return (
    <Figure title={title}>
      <ol className="timeline">
        {events.map(([y, e], i) => (
          <li key={i}>
            <span className="year">{y}</span>
            <span>{e}</span>
          </li>
        ))}
      </ol>
    </Figure>
  );
}
const timeline = (labels: L<{ title: string; events: Events }>) =>
  function TimelineDiagram({ locale }: { locale: Locale }) {
    return <Timeline {...pick(labels, locale)} />;
  };

const RevolutionTimeline = timeline({
  en: { title: "The American Revolution", events: [["1775", "Lexington and Concord; Battle of Bunker Hill"], ["1776", "Declaration of Independence (July 4)"], ["1776", "Washington crosses the Delaware; Battle of Trenton"], ["1777", "Battle of Saratoga"], ["1777", "Winter at Valley Forge (1777–78)"], ["1778", "France joins as an ally"], ["1781", "British surrender at Yorktown"], ["1783", "Treaty of Paris: Britain recognizes independence"]] },
  es: { title: "La Revolución Estadounidense", events: [["1775", "Lexington y Concord; batalla de Bunker Hill"], ["1776", "Declaración de Independencia (4 de julio)"], ["1776", "Washington cruza el Delaware; batalla de Trenton"], ["1777", "Batalla de Saratoga"], ["1777", "Invierno en Valley Forge (1777–78)"], ["1778", "Francia se une como aliada"], ["1781", "Rendición británica en Yorktown"], ["1783", "Tratado de París: Gran Bretaña reconoce la independencia"]] },
  hi: { title: "अमेरिकी क्रांति", events: [["1775", "लेक्सिंगटन और कॉनकॉर्ड; बंकर हिल की लड़ाई"], ["1776", "स्वतंत्रता की घोषणा (4 जुलाई)"], ["1776", "वॉशिंगटन ने डेलावेयर नदी पार की; ट्रेंटन की लड़ाई"], ["1777", "सारातोगा की लड़ाई"], ["1777", "वैली फ़ोर्ज में सर्दी (1777–78)"], ["1778", "फ़्रांस सहयोगी बना"], ["1781", "यॉर्कटाउन में ब्रिटिश आत्मसमर्पण"], ["1783", "पेरिस की संधि: ब्रिटेन ने स्वतंत्रता मानी"]] },
  "zh-Hans": { title: "美国革命", events: [["1775", "列克星敦和康科德之战；邦克山战役"], ["1776", "独立宣言（7月4日）"], ["1776", "华盛顿横渡特拉华河；特伦顿战役"], ["1777", "萨拉托加战役"], ["1777", "在福吉谷过冬（1777–78）"], ["1778", "法国作为盟友参战"], ["1781", "英军在约克镇投降"], ["1783", "《巴黎条约》：英国承认美国独立"]] },
  pl: { title: "Rewolucja amerykańska", events: [["1775", "Lexington i Concord; bitwa pod Bunker Hill"], ["1776", "Deklaracja Niepodległości (4 lipca)"], ["1776", "Waszyngton przeprawia się przez Delaware; bitwa pod Trenton"], ["1777", "Bitwa pod Saratogą"], ["1777", "Zima w Valley Forge (1777–78)"], ["1778", "Francja przystępuje jako sojusznik"], ["1781", "Kapitulacja Brytyjczyków pod Yorktown"], ["1783", "Traktat paryski: Wielka Brytania uznaje niepodległość"]] },
});

const CivilWarTimeline = timeline({
  en: { title: "The Civil War and Reconstruction", events: [["1860", "Lincoln elected; Southern states begin to secede"], ["1861", "Confederates fire on Fort Sumter; war begins"], ["1862", "Battle of Antietam"], ["1863", "Emancipation Proclamation takes effect (Jan. 1)"], ["1863", "Gettysburg and Vicksburg (July)"], ["1864", "Sherman's March to the Sea"], ["1865", "Lee surrenders at Appomattox; Lincoln assassinated"], ["1865", "13th Amendment ends slavery"], ["1868", "14th Amendment: citizenship and equal protection"], ["1870", "15th Amendment: voting regardless of race"]] },
  es: { title: "La Guerra Civil y la Reconstrucción", events: [["1860", "Elección de Lincoln; estados del Sur comienzan a separarse"], ["1861", "Los confederados atacan Fort Sumter; empieza la guerra"], ["1862", "Batalla de Antietam"], ["1863", "Entra en vigor la Proclamación de Emancipación (1 de enero)"], ["1863", "Gettysburg y Vicksburg (julio)"], ["1864", "Marcha de Sherman hacia el mar"], ["1865", "Lee se rinde en Appomattox; asesinan a Lincoln"], ["1865", "La Enmienda 13 termina la esclavitud"], ["1868", "Enmienda 14: ciudadanía e igual protección"], ["1870", "Enmienda 15: voto sin importar la raza"]] },
  hi: { title: "गृहयुद्ध और पुनर्निर्माण", events: [["1860", "लिंकन चुने गए; दक्षिणी राज्य अलग होने लगे"], ["1861", "कॉन्फ़ेडरेट्स ने फ़ोर्ट सम्टर पर हमला किया; युद्ध शुरू"], ["1862", "एंटीटम की लड़ाई"], ["1863", "मुक्ति उद्घोषणा लागू (1 जनवरी)"], ["1863", "गेटिसबर्ग और विक्सबर्ग (जुलाई)"], ["1864", "शर्मन का समुद्र तक मार्च"], ["1865", "ली ने एपोमैटॉक्स में आत्मसमर्पण किया; लिंकन की हत्या"], ["1865", "13वें संशोधन से दासता समाप्त"], ["1868", "14वाँ संशोधन: नागरिकता और समान सुरक्षा"], ["1870", "15वाँ संशोधन: नस्ल से परे मतदान"]] },
  "zh-Hans": { title: "南北战争与重建", events: [["1860", "林肯当选；南方各州开始脱离联邦"], ["1861", "邦联军炮击萨姆特堡；战争开始"], ["1862", "安提坦战役"], ["1863", "《解放奴隶宣言》生效（1月1日）"], ["1863", "葛底斯堡和维克斯堡战役（7月）"], ["1864", "谢尔曼向海洋进军"], ["1865", "李在阿波马托克斯投降；林肯遇刺"], ["1865", "第十三修正案废除奴隶制"], ["1868", "第十四修正案：公民身份和平等保护"], ["1870", "第十五修正案：不论种族均可投票"]] },
  pl: { title: "Wojna secesyjna i Rekonstrukcja", events: [["1860", "Wybór Lincolna; stany Południa zaczynają się odłączać"], ["1861", "Konfederaci ostrzeliwują Fort Sumter; początek wojny"], ["1862", "Bitwa nad Antietam"], ["1863", "Wchodzi w życie Proklamacja emancypacji (1 stycznia)"], ["1863", "Gettysburg i Vicksburg (lipiec)"], ["1864", "Marsz Shermana do morza"], ["1865", "Lee kapituluje pod Appomattox; zamach na Lincolna"], ["1865", "13. poprawka znosi niewolnictwo"], ["1868", "14. poprawka: obywatelstwo i równa ochrona prawa"], ["1870", "15. poprawka: prawo głosu bez względu na rasę"]] },
});

const VotingRightsTimeline = timeline({
  en: { title: "Who can vote: four amendments", events: [["1870", "15th Amendment: a male citizen of any race"], ["1920", "19th Amendment: women can vote"], ["1964", "24th Amendment: no poll tax in federal elections"], ["1965", "Voting Rights Act enforces these rights"], ["1971", "26th Amendment: citizens 18 and older"]] },
  es: { title: "Quién puede votar: cuatro enmiendas", events: [["1870", "Enmienda 15: un ciudadano varón de cualquier raza"], ["1920", "Enmienda 19: las mujeres pueden votar"], ["1964", "Enmienda 24: sin impuesto electoral en elecciones federales"], ["1965", "La Ley de Derecho al Voto hace cumplir estos derechos"], ["1971", "Enmienda 26: ciudadanos de 18 años o más"]] },
  hi: { title: "कौन वोट दे सकता है: चार संशोधन", events: [["1870", "15वाँ संशोधन: किसी भी नस्ल का पुरुष नागरिक"], ["1920", "19वाँ संशोधन: महिलाएँ वोट दे सकती हैं"], ["1964", "24वाँ संशोधन: संघीय चुनावों में कोई मतदान कर नहीं"], ["1965", "वोटिंग राइट्स एक्ट इन अधिकारों को लागू करता है"], ["1971", "26वाँ संशोधन: 18 वर्ष और उससे अधिक के नागरिक"]] },
  "zh-Hans": { title: "谁可以投票：四项修正案", events: [["1870", "第十五修正案：任何种族的男性公民"], ["1920", "第十九修正案：女性可以投票"], ["1964", "第二十四修正案：联邦选举不得征收人头税"], ["1965", "《投票权法》保障这些权利"], ["1971", "第二十六修正案：18 岁及以上的公民"]] },
  pl: { title: "Kto może głosować: cztery poprawki", events: [["1870", "15. poprawka: obywatel płci męskiej dowolnej rasy"], ["1920", "19. poprawka: kobiety mogą głosować"], ["1964", "24. poprawka: zakaz podatku wyborczego w wyborach federalnych"], ["1965", "Ustawa o prawach wyborczych egzekwuje te prawa"], ["1971", "26. poprawka: obywatele w wieku 18 lat i starsi"]] },
});

const WorldWarsTimeline = timeline({
  en: { title: "World wars and the Depression", events: [["1914", "World War I begins in Europe"], ["1917", "U.S. enters World War I"], ["1918", "Fighting ends (Nov. 11)"], ["1929", "Stock market crash; Great Depression begins"], ["1933", "Franklin Roosevelt becomes president"], ["1939", "World War II begins in Europe"], ["1941", "Japan attacks Pearl Harbor (Dec. 7); U.S. enters the war"], ["1944", "D-Day (June 6), led by Gen. Eisenhower"], ["1945", "Germany and Japan surrender"]] },
  es: { title: "Guerras mundiales y la Depresión", events: [["1914", "Empieza la Primera Guerra Mundial en Europa"], ["1917", "EE. UU. entra en la Primera Guerra Mundial"], ["1918", "Terminan los combates (11 de nov.)"], ["1929", "Caída de la bolsa; empieza la Gran Depresión"], ["1933", "Franklin Roosevelt llega a la presidencia"], ["1939", "Empieza la Segunda Guerra Mundial en Europa"], ["1941", "Japón ataca Pearl Harbor (7 de dic.); EE. UU. entra en la guerra"], ["1944", "Día D (6 de junio), dirigido por el general Eisenhower"], ["1945", "Alemania y Japón se rinden"]] },
  hi: { title: "विश्व युद्ध और महामंदी", events: [["1914", "यूरोप में प्रथम विश्व युद्ध शुरू"], ["1917", "अमेरिका प्रथम विश्व युद्ध में शामिल"], ["1918", "लड़ाई समाप्त (11 नवंबर)"], ["1929", "शेयर बाज़ार गिरा; महामंदी शुरू"], ["1933", "फ़्रैंकलिन रूज़वेल्ट राष्ट्रपति बने"], ["1939", "यूरोप में द्वितीय विश्व युद्ध शुरू"], ["1941", "जापान ने पर्ल हार्बर पर हमला किया (7 दिसंबर); अमेरिका युद्ध में शामिल"], ["1944", "डी-डे (6 जून), जनरल आइज़नहावर के नेतृत्व में"], ["1945", "जर्मनी और जापान का आत्मसमर्पण"]] },
  "zh-Hans": { title: "世界大战与大萧条", events: [["1914", "第一次世界大战在欧洲爆发"], ["1917", "美国参加第一次世界大战"], ["1918", "战斗结束（11月11日）"], ["1929", "股市崩盘；大萧条开始"], ["1933", "富兰克林·罗斯福就任总统"], ["1939", "第二次世界大战在欧洲爆发"], ["1941", "日本袭击珍珠港（12月7日）；美国参战"], ["1944", "诺曼底登陆（6月6日），由艾森豪威尔将军指挥"], ["1945", "德国和日本投降"]] },
  pl: { title: "Wojny światowe i Wielki Kryzys", events: [["1914", "W Europie wybucha I wojna światowa"], ["1917", "USA przystępują do I wojny światowej"], ["1918", "Koniec walk (11 listopada)"], ["1929", "Krach na giełdzie; początek Wielkiego Kryzysu"], ["1933", "Franklin Roosevelt zostaje prezydentem"], ["1939", "W Europie wybucha II wojna światowa"], ["1941", "Japonia atakuje Pearl Harbor (7 grudnia); USA przystępują do wojny"], ["1944", "D-Day (6 czerwca) pod dowództwem gen. Eisenhowera"], ["1945", "Kapitulacja Niemiec i Japonii"]] },
});

const ColdWarTimeline = timeline({
  en: { title: "The Cold War", events: [["1947", "Truman Doctrine: help nations resist communism"], ["1950", "Korean War begins"], ["1953", "Korean War armistice (fighting stops)"], ["1962", "Cuban Missile Crisis"], ["1965", "Large U.S. combat forces sent to Vietnam"], ["1969", "Americans land on the moon"], ["1973", "U.S. combat forces leave Vietnam"], ["1989", "Berlin Wall falls"], ["1991", "Soviet Union breaks apart"]] },
  es: { title: "La Guerra Fría", events: [["1947", "Doctrina Truman: ayudar a naciones a resistir el comunismo"], ["1950", "Empieza la Guerra de Corea"], ["1953", "Armisticio en Corea (cesan los combates)"], ["1962", "Crisis de los misiles en Cuba"], ["1965", "Grandes fuerzas de combate de EE. UU. van a Vietnam"], ["1969", "Estadounidenses llegan a la Luna"], ["1973", "Las fuerzas de combate de EE. UU. salen de Vietnam"], ["1989", "Cae el Muro de Berlín"], ["1991", "Se disuelve la Unión Soviética"]] },
  hi: { title: "शीत युद्ध", events: [["1947", "ट्रूमन सिद्धांत: देशों को साम्यवाद का विरोध करने में मदद"], ["1950", "कोरियाई युद्ध शुरू"], ["1953", "कोरियाई युद्धविराम (लड़ाई रुकी)"], ["1962", "क्यूबा मिसाइल संकट"], ["1965", "बड़ी अमेरिकी लड़ाकू सेनाएँ वियतनाम भेजी गईं"], ["1969", "अमेरिकी चाँद पर उतरे"], ["1973", "अमेरिकी लड़ाकू सेनाएँ वियतनाम से लौटीं"], ["1989", "बर्लिन की दीवार गिरी"], ["1991", "सोवियत संघ टूटा"]] },
  "zh-Hans": { title: "冷战", events: [["1947", "杜鲁门主义：帮助各国抵御共产主义"], ["1950", "朝鲜战争爆发"], ["1953", "朝鲜停战（战斗停止）"], ["1962", "古巴导弹危机"], ["1965", "美国向越南派遣大批作战部队"], ["1969", "美国人登上月球"], ["1973", "美国作战部队撤离越南"], ["1989", "柏林墙倒塌"], ["1991", "苏联解体"]] },
  pl: { title: "Zimna wojna", events: [["1947", "Doktryna Trumana: pomoc państwom w przeciwstawianiu się komunizmowi"], ["1950", "Początek wojny koreańskiej"], ["1953", "Rozejm w Korei (koniec walk)"], ["1962", "Kryzys kubański"], ["1965", "Do Wietnamu trafiają duże amerykańskie siły bojowe"], ["1969", "Amerykanie lądują na Księżycu"], ["1973", "Amerykańskie siły bojowe opuszczają Wietnam"], ["1989", "Upadek muru berlińskiego"], ["1991", "Rozpad Związku Radzieckiego"]] },
});

const Succession = timeline({
  en: { title: "If the President can no longer serve", events: [["1st", "Vice President"], ["2nd", "Speaker of the House"], ["3rd", "President pro tempore of the Senate"], ["4th", "Secretary of State"], ["then", "Other Cabinet secretaries, in the order set by law"]] },
  es: { title: "Si el Presidente ya no puede servir", events: [["1.º", "Vicepresidente"], ["2.º", "Presidente de la Cámara de Representantes"], ["3.º", "Presidente pro tempore del Senado"], ["4.º", "Secretario de Estado"], ["luego", "Otros secretarios del Gabinete, en el orden que fija la ley"]] },
  hi: { title: "यदि राष्ट्रपति सेवा न कर सकें", events: [["1", "उपराष्ट्रपति"], ["2", "हाउस के स्पीकर"], ["3", "सीनेट के प्रेसिडेंट प्रो टेम्पोर"], ["4", "विदेश मंत्री (सेक्रेटरी ऑफ़ स्टेट)"], ["फिर", "कैबिनेट के अन्य सचिव, कानून में तय क्रम में"]] },
  "zh-Hans": { title: "如果总统无法继续任职", events: [["第1", "副总统"], ["第2", "众议院议长"], ["第3", "参议院临时议长"], ["第4", "国务卿"], ["之后", "其他内阁部长，按法律规定的顺序"]] },
  pl: { title: "Jeśli Prezydent nie może dalej sprawować urzędu", events: [["1.", "Wiceprezydent"], ["2.", "Spiker Izby Reprezentantów"], ["3.", "Przewodniczący pro tempore Senatu"], ["4.", "Sekretarz stanu"], ["potem", "Pozostali członkowie gabinetu, w kolejności ustalonej prawem"]] },
});

// ---------------------------------------------------------------------------
function Flag({ locale }: { locale: Locale }) {
  const t = pick(
    {
      en: { title: "What the flag's parts mean", stripes: "13 stripes", stripesSub: "the 13 original colonies", stars: "50 stars", starsSub: "one for each state" },
      es: { title: "Qué significan las partes de la bandera", stripes: "13 franjas", stripesSub: "las 13 colonias originales", stars: "50 estrellas", starsSub: "una por cada estado" },
      hi: { title: "झंडे के हिस्सों का अर्थ", stripes: "13 धारियाँ", stripesSub: "13 मूल उपनिवेश", stars: "50 तारे", starsSub: "हर राज्य के लिए एक" },
      "zh-Hans": { title: "国旗各部分的含义", stripes: "13 条条纹", stripesSub: "最初的 13 个殖民地", stars: "50 颗星", starsSub: "每个州一颗" },
      pl: { title: "Co oznaczają części flagi", stripes: "13 pasów", stripesSub: "13 pierwotnych kolonii", stars: "50 gwiazd", starsSub: "po jednej na każdy stan" },
    },
    locale,
  );
  // The real layout: 9 rows of stars alternating 6 and 5 = 50.
  const stars: ReactNode[] = [];
  for (let r = 0; r < 9; r++) {
    const n = r % 2 ? 5 : 6;
    for (let c = 0; c < n; c++) stars.push(<circle key={`${r}-${c}`} cx={20 + c * 30 + (r % 2 ? 15 : 0)} cy={13 + r * 14.5} r={4} fill="#fff" />);
  }
  const h = 280 / 13;
  return (
    <Figure title={t.title}>
      <svg viewBox="0 0 680 300" role="img" aria-label={t.title}>
        <g transform="translate(10 10)">
          {Array.from({ length: 13 }, (_, i) => (
            <rect key={i} x={0} y={i * h} width={420} height={h} fill={i % 2 ? "#fff" : "#b22234"} />
          ))}
          <rect x={0} y={0} width={420} height={280} fill="none" stroke="#ccc" />
          <rect x={0} y={0} width={190} height={h * 7} fill="#3c3b6e" />
          {stars}
        </g>
        <path d="M150 60 L445 60" className="arrow" />
        <circle cx="150" cy="60" r="4" className="arrowhead" />
        <text x="455" y="56" className="lbl strong">{t.stars}</text>
        <text x="455" y="78" className="lbl small">{t.starsSub}</text>
        <path d="M400 220 L445 220" className="arrow" />
        <circle cx="400" cy="220" r="4" className="arrowhead" />
        <text x="455" y="216" className="lbl strong">{t.stripes}</text>
        <text x="455" y="238" className="lbl small">{t.stripesSub}</text>
      </svg>
    </Figure>
  );
}

const registry: Record<string, (p: { locale: Locale }) => ReactNode> = {
  "great-compromise": GreatCompromise,
  "three-branches": ThreeBranches,
  federalism: Federalism,
  "house-vs-senate": HouseVsSenate,
  "founding-timeline": FoundingTimeline,
  "revolution-timeline": RevolutionTimeline,
  "civil-war-timeline": CivilWarTimeline,
  "voting-rights-timeline": VotingRightsTimeline,
  "world-wars-timeline": WorldWarsTimeline,
  "cold-war-timeline": ColdWarTimeline,
  succession: Succession,
  flag: Flag,
};

export const diagramNames = Object.keys(registry);

export function Diagram({ name, locale }: { name: string; locale: Locale }) {
  const C = registry[name];
  if (!C) return null;
  return <C locale={locale} />;
}
