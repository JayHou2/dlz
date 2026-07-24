"use client";

import { useEffect, useState } from "react";

type Lang = "en" | "ar" | "es" | "zh";

const productContent = {
  en: {
    label: "02 — PRODUCT RANGE", title: "Formats made to fit your space.",
    intro: "Square and rectangular mats, rubber tiles, interlocking puzzle mats and rolls. Thickness, density, dimensions and colors can be customized.",
    items: [["Rubber rolls", "Continuous surfacing in multiple color-fleck options."], ["Square & rectangular mats", "Flexible dimensions and thicknesses for project requirements."], ["Interlocking puzzle mats", "Easy-to-place modular flooring with secure edges."], ["Custom colors", "Black, solid colors and mixed EPDM color-fleck finishes."]],
  },
  ar: {
    label: "02 — مجموعة المنتجات", title: "أشكال تناسب مساحتك.",
    intro: "حصائر مربعة ومستطيلة، بلاط مطاطي، قطع متشابكة ولفائف. يمكن تخصيص السماكة والكثافة والأبعاد والألوان.",
    items: [["لفائف مطاطية", "أسطح متصلة بخيارات ألوان متعددة."], ["حصائر مربعة ومستطيلة", "أبعاد وسماكات مرنة حسب المشروع."], ["قطع متشابكة", "أرضيات وحدات سهلة التركيب بحواف ثابتة."], ["ألوان مخصصة", "أسود وألوان كاملة وتشطيبات بحبيبات EPDM."]],
  },
  es: {
    label: "02 — GAMA DE PRODUCTOS", title: "Formatos para cada espacio.",
    intro: "Tapetes cuadrados y rectangulares, losetas, piezas tipo puzzle y rollos. Espesor, densidad, medidas y colores personalizables.",
    items: [["Rollos de caucho", "Superficie continua con varias opciones de color."], ["Tapetes cuadrados y rectangulares", "Dimensiones y espesores flexibles."], ["Losetas tipo puzzle", "Pavimento modular fácil de instalar."], ["Colores personalizados", "Negro, colores sólidos y acabados EPDM."]],
  },
  zh: {
    label: "02 — 产品系列", title: "多种形态，适配不同空间。",
    intro: "提供正方形、长方形橡胶垫、地砖型、拼图型和卷材；厚度、密度、尺寸和颜色均可定制。",
    items: [["橡胶卷材", "适合大面积连续铺设，多种彩点方案可选。"], ["方形与长方形垫", "尺寸与厚度灵活，按项目需求生产。"], ["拼图式橡胶垫", "模块化铺装，安装方便、连接稳固。"], ["多种颜色定制", "黑色、纯色及多种 EPDM 彩点表面。"]],
  },
};

const materialContent = {
  en: {
    label: "MATERIAL QUALITY",
    title: "Better materials. Better performance.",
    text: "Every durable surface begins with the compound. We select clean, consistently graded recycled rubber granules and quality EPDM color particles, then control particle distribution, binder ratio and pressing conditions. The result is stable density, reliable resilience, strong wear resistance and a finish that stays consistent from sample to production.",
    points: [["SELECTED GRANULES", "Clean, controlled particle sizes"], ["STABLE COMPOUND", "Consistent density and resilience"], ["QUALITY EPDM", "Rich, durable color options"], ["BATCH CONTROL", "Repeatable project production"]],
  },
  ar: {
    label: "جودة المواد", title: "مواد أفضل. أداء أفضل.",
    text: "يبدأ كل سطح متين بتركيبة جيدة. نختار حبيبات مطاط معاد تدويرها نظيفة ومتدرجة بعناية وجزيئات EPDM ملونة عالية الجودة، مع التحكم في توزيع الحبيبات ونسبة المادة الرابطة وظروف الضغط. النتيجة كثافة مستقرة ومرونة موثوقة ومقاومة قوية للتآكل وتشطيب متناسق من العينة حتى الإنتاج.",
    points: [["حبيبات مختارة", "أحجام نظيفة ومضبوطة"], ["تركيبة مستقرة", "كثافة ومرونة متناسقة"], ["EPDM عالي الجودة", "خيارات ألوان غنية ومتينة"], ["ضبط الدفعات", "إنتاج متكرر للمشاريع"]],
  },
  es: {
    label: "CALIDAD DE MATERIALES", title: "Mejores materiales. Mejor rendimiento.",
    text: "Toda superficie duradera comienza con la mezcla. Seleccionamos gránulos de caucho reciclado limpios y uniformes y partículas EPDM de calidad, controlando la distribución, la proporción de aglutinante y el prensado. Así logramos densidad estable, elasticidad fiable, resistencia al desgaste y acabados consistentes.",
    points: [["GRÁNULOS SELECCIONADOS", "Tamaños limpios y controlados"], ["MEZCLA ESTABLE", "Densidad y elasticidad constantes"], ["EPDM DE CALIDAD", "Colores ricos y duraderos"], ["CONTROL DE LOTES", "Producción uniforme por proyecto"]],
  },
  zh: {
    label: "原材料品质", title: "好材料，决定好性能。",
    text: "耐用的橡胶铺装，首先取决于稳定的原料与配方。我们精选洁净、粒径均匀的再生橡胶颗粒和优质 EPDM 彩色颗粒，并严格控制颗粒分布、胶黏剂比例与压制条件。由此获得稳定密度、可靠回弹、出色耐磨性，以及从样品到批量生产都保持一致的表面效果。",
    points: [["精选橡胶颗粒", "洁净、粒径均匀"], ["稳定配方", "密度和回弹表现一致"], ["优质 EPDM", "色彩丰富且持久"], ["批次控制", "项目生产稳定可复现"]],
  },
};

const content = {
  en: {
    nav: ["Applications", "Products", "Why our rubber", "Factory", "Contact"],
    tag: "RUBBER SURFACING · DIRECT FROM MANUFACTURER",
    title: "Rubber flooring built for demanding spaces.",
    intro: "Durable rubber mats and tiles for gyms, schools, studios, ranges and building projects — made to your specification and shipped worldwide.",
    quote: "Request a quote",
    explore: "Explore applications",
    factory: "Factory direct",
    custom: "Custom sizes & density",
    export: "Global export support",
    applications: "One material. Many spaces.",
    applicationsSub: "Engineered for safety, comfort, noise control and long service life across commercial environments.",
    uses: [
      ["GYM & FITNESS", "Impact absorption for free-weight zones, cardio rooms and functional training."],
      ["SCHOOLS & STUDIOS", "Comfortable, resilient flooring for schools, yoga rooms and martial arts studios."],
      ["SHOOTING RANGES", "High-density rubber solutions designed to support acoustic and impact-control systems."],
      ["BUILDING ENVELOPES", "Rubber-based layers for exterior-wall acoustic insulation and thermal systems."],
    ],
    proof: "Built around your project",
    proofTitle: "From compound to finished surface.",
    proofText: "Tell us your area, application and performance target. Our team helps match thickness, density, color and format to your installation.",
    steps: ["Share project details", "Confirm specification", "Sample & quotation", "Production & export"],
    features: ["Wear resistant", "Shock absorbing", "Noise reducing", "Easy to maintain", "Custom colors", "Indoor & outdoor options"],
    aboutKicker: "MANUFACTURING PARTNER",
    aboutTitle: "A practical factory team, ready for global projects.",
    aboutText: "We manufacture rubber mats and surfacing products for commercial and institutional spaces. OEM, project-based specifications and export packaging are available.",
    stat1: "Flexible", stat1b: "MOQ options", stat2: "OEM", stat2b: "custom production", stat3: "Global", stat3b: "shipping support",
    contactKicker: "START A CONVERSATION",
    contactTitle: "Tell us what you are building.",
    contactText: "Send your application, required area, size or thickness, target country and any reference photos. We will help define the right product.",
    whatsapp: "Chat on WhatsApp", email: "Email our team",
    note: "Contact details will be updated when you provide them.",
    footer: "Rubber surfacing solutions · Made for projects worldwide",
  },
  ar: {
    nav: ["الاستخدامات", "المنتجات", "لماذا منتجاتنا", "المصنع", "تواصل معنا"],
    tag: "أسطح مطاطية · مباشرة من المصنع",
    title: "أرضيات مطاطية مصممة للأماكن الصعبة.",
    intro: "حصائر وبلاط مطاطي متين للصالات الرياضية والمدارس والاستوديوهات وميادين الرماية ومشاريع البناء — نصنعها حسب مواصفاتكم ونشحنها عالمياً.",
    quote: "اطلب عرض سعر", explore: "استكشف الاستخدامات",
    factory: "مباشرة من المصنع", custom: "مقاسات وكثافات مخصصة", export: "دعم التصدير العالمي",
    applications: "مادة واحدة. استخدامات كثيرة.",
    applicationsSub: "مصممة للسلامة والراحة والتحكم في الضوضاء وعمر خدمة طويل.",
    uses: [["اللياقة والصالات", "امتصاص الصدمات لمناطق الأوزان والتدريب."], ["المدارس والاستوديوهات", "أرضيات مريحة ومرنة لليوغا والفنون القتالية."], ["ميادين الرماية", "حلول مطاطية عالية الكثافة لأنظمة الصوت والتحكم بالصدمات."], ["واجهات المباني", "طبقات مطاطية للعزل الصوتي والحراري للجدران الخارجية."]],
    proof: "مصمم لمشروعك", proofTitle: "من الخلطة إلى السطح النهائي.", proofText: "أخبرنا بالمساحة والاستخدام والأداء المطلوب، وسنحدد السماكة والكثافة واللون والشكل المناسب.",
    steps: ["تفاصيل المشروع", "تأكيد المواصفات", "عينة وعرض سعر", "الإنتاج والتصدير"],
    features: ["مقاوم للاهتراء", "ماص للصدمات", "يقلل الضوضاء", "سهل الصيانة", "ألوان مخصصة", "خيارات داخلية وخارجية"],
    aboutKicker: "شريك التصنيع", aboutTitle: "فريق مصنع عملي جاهز للمشاريع العالمية.", aboutText: "نصنع الحصائر والأسطح المطاطية للمساحات التجارية والمؤسسية، مع خدمات OEM والتعبئة للتصدير.",
    stat1: "مرن", stat1b: "خيارات الحد الأدنى", stat2: "OEM", stat2b: "إنتاج مخصص", stat3: "عالمي", stat3b: "دعم الشحن",
    contactKicker: "ابدأ المحادثة", contactTitle: "أخبرنا ماذا تبني.", contactText: "أرسل الاستخدام والمساحة والمقاس أو السماكة والدولة المستهدفة وأي صور مرجعية.",
    whatsapp: "تواصل عبر واتساب", email: "راسلنا بالبريد", note: "سيتم تحديث بيانات التواصل بعد تزويدنا بها.",
    footer: "حلول الأسطح المطاطية · لمشاريع حول العالم",
  },
  es: {
    nav: ["Aplicaciones", "Productos", "Ventajas", "Fábrica", "Contacto"], tag: "SUPERFICIES DE CAUCHO · DIRECTO DE FÁBRICA",
    title: "Pavimentos de caucho para espacios exigentes.", intro: "Losetas y tapetes duraderos para gimnasios, escuelas, estudios, campos de tiro y construcción, fabricados a medida y enviados a todo el mundo.",
    quote: "Solicitar cotización", explore: "Ver aplicaciones", factory: "Directo de fábrica", custom: "Medidas y densidad a medida", export: "Soporte de exportación",
    applications: "Un material. Muchos espacios.", applicationsSub: "Seguridad, confort, control acústico y larga vida útil para entornos comerciales.",
    uses: [["GIMNASIOS", "Absorción de impactos para pesas y entrenamiento funcional."], ["ESCUELAS Y ESTUDIOS", "Suelo cómodo para yoga, escuelas y artes marciales."], ["CAMPOS DE TIRO", "Soluciones de alta densidad para control acústico y de impactos."], ["FACHADAS", "Capas de caucho para aislamiento acústico y térmico exterior."]],
    proof: "Hecho para su proyecto", proofTitle: "Del compuesto a la superficie final.", proofText: "Indíquenos área, uso y rendimiento. Le ayudamos a definir espesor, densidad, color y formato.",
    steps: ["Datos del proyecto", "Confirmar especificación", "Muestra y precio", "Producción y envío"], features: ["Resistente", "Absorbe impactos", "Reduce ruido", "Fácil limpieza", "Colores personalizados", "Interior y exterior"],
    aboutKicker: "SOCIO DE FABRICACIÓN", aboutTitle: "Un equipo de fábrica listo para proyectos globales.", aboutText: "Fabricamos productos de caucho para espacios comerciales e institucionales. Disponibles OEM y embalaje de exportación.",
    stat1: "Flexible", stat1b: "opciones MOQ", stat2: "OEM", stat2b: "producción a medida", stat3: "Global", stat3b: "soporte logístico",
    contactKicker: "HABLEMOS", contactTitle: "Cuéntenos qué está construyendo.", contactText: "Envíe uso, área, medida o espesor, país de destino y fotos de referencia.",
    whatsapp: "Hablar por WhatsApp", email: "Enviar email", note: "Actualizaremos los datos cuando nos los proporcione.", footer: "Soluciones de caucho · Para proyectos globales",
  },
  zh: {
    nav: ["应用场景", "产品系列", "产品优势", "工厂实力", "联系我们"], tag: "橡胶铺装材料 · 工厂直供",
    title: "为高强度空间而生的橡胶地面。", intro: "耐用橡胶垫与橡胶地砖，适用于健身房、学校、瑜伽馆、跆拳道馆、靶场及建筑工程；支持按需定制和全球发货。",
    quote: "获取报价", explore: "查看应用", factory: "工厂直供", custom: "尺寸密度可定制", export: "全球出口支持",
    applications: "一种材料，多种空间。", applicationsSub: "兼顾安全、舒适、降噪与耐久，满足商业空间的长期使用要求。",
    uses: [["健身房", "适合力量区、有氧区与功能训练区，缓冲冲击。"], ["学校与运动场馆", "适合学校、瑜伽馆与跆拳道馆，舒适耐用。"], ["靶场", "高密度橡胶方案，辅助吸音和冲击控制系统。"], ["建筑外墙", "可用于外墙隔音、保温系统的橡胶功能层。"]],
    proof: "围绕项目定制", proofTitle: "从配方到成品铺装。", proofText: "告诉我们面积、用途和性能要求，我们协助匹配厚度、密度、颜色与规格。",
    steps: ["提交项目需求", "确认产品规格", "寄样与报价", "生产与出口"], features: ["耐磨", "缓冲冲击", "降低噪音", "易于维护", "颜色定制", "室内外可选"],
    aboutKicker: "生产合作伙伴", aboutTitle: "务实的工厂团队，服务全球项目。", aboutText: "我们生产商用及公共空间橡胶垫和铺装产品，支持 OEM、项目定制与出口包装。",
    stat1: "灵活", stat1b: "起订量方案", stat2: "OEM", stat2b: "定制生产", stat3: "全球", stat3b: "物流支持",
    contactKicker: "开始沟通", contactTitle: "告诉我们您在建什么项目。", contactText: "请发送应用场景、铺设面积、尺寸或厚度、目标国家及参考图片，我们将协助确定合适产品。",
    whatsapp: "WhatsApp 沟通", email: "发送邮件", note: "您提供联系方式后，此处将更新为真实信息。", footer: "橡胶铺装解决方案 · 服务全球项目",
  },
};

export default function Home() {
  const assetBase = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const [lang, setLang] = useState<Lang>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = content[lang];
  const p = productContent[lang];
  const m = materialContent[lang];
  const rtl = lang === "ar";
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = rtl ? "rtl" : "ltr";
  }, [lang, rtl]);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("isVisible");
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <header className={`nav ${menuOpen ? "menuOpen" : ""}`}>
        <a className="brand" href="#top" aria-label="Pengjie Rubber home"><span>PJ</span><strong>PENGJIE<br />RUBBER</strong></a>
        <nav aria-label="Primary navigation">{t.nav.map((item, i) => <a key={item} onClick={() => setMenuOpen(false)} href={["#applications", "#products", "#advantages", "#factory", "#contact"][i]}>{item}</a>)}</nav>
        <div className="navActions">
          <label className="language"><span>◎</span><select value={lang} onChange={(e) => setLang(e.target.value as Lang)} aria-label="Language">
            <option value="en">English</option><option value="ar">العربية</option><option value="es">Español</option><option value="zh">中文</option>
          </select></label>
          <a className="navCta" href="#contact">{t.quote}<span>↗</span></a>
          <button className="menuButton" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><i/><i/></button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="heroCopy">
          <div className="heroGlow"/>
          <p className="eyebrow">{t.tag}</p>
          <h1>{t.title}</h1>
          <p className="lead">{t.intro}</p>
          <div className="actions"><a className="button primary" href="#contact">{t.quote} <b>↗</b></a><a className="button text" href="#applications">{t.explore} <b>↓</b></a></div>
          <div className="trust"><span>● {t.factory}</span><span>◆ {t.custom}</span><span>✦ {t.export}</span></div>
        </div>
        <div className="heroVisual">
          <img src={`${assetBase}/products/rubber-rolls.jpg`} alt="Pengjie Rubber color-fleck rubber flooring rolls" />
          <div className="sampleCard"><span>01</span><strong>CUSTOM RUBBER<br />FLOORING</strong><small>ROLLS · TILES<br />MATS · PUZZLE</small></div>
        </div>
      </section>

      <section className="section applications reveal" id="applications">
        <div className="sectionHead"><div><p className="eyebrow">01 — APPLICATIONS</p><h2>{t.applications}</h2></div><p>{t.applicationsSub}</p></div>
        <div className="useGrid">{t.uses.map((use, i) => <article key={use[0]} className={`useCard use${i+1}`}><span>0{i+1}</span><div className="scene"><i/><i/><i/></div><div><h3>{use[0]}</h3><p>{use[1]}</p></div></article>)}</div>
      </section>

      <section className="products reveal" id="products">
        <div className="sectionHead"><div><p className="eyebrow">{p.label}</p><h2>{p.title}</h2></div><p>{p.intro}</p></div>
        <div className="productGrid">
          {["/products/rubber-rolls.jpg", "/products/tile-underside.jpg", "/products/puzzle-mats.jpg", "/products/color-range.jpg"].map((src, i) =>
            <article className="productCard" key={src}><img src={`${assetBase}${src}`} alt={p.items[i][0]} /><div><span>0{i+1}</span><h3>{p.items[i][0]}</h3><p>{p.items[i][1]}</p></div></article>
          )}
        </div>
      </section>

      <section className="materials reveal">
        <div className="materialImage" aria-hidden="true" style={{backgroundImage: `linear-gradient(135deg,rgba(14,17,12,.05),rgba(14,17,12,.48)),url("${assetBase}/products/color-range.jpg")`}}><div className="materialOrb orbOne"/><div className="materialOrb orbTwo"/></div>
        <div className="materialCopy">
          <p className="eyebrow">03 — {m.label}</p>
          <h2>{m.title}</h2>
          <p>{m.text}</p>
          <div className="materialPoints">{m.points.map((point, i) => <div key={point[0]}><span>0{i+1}</span><strong>{point[0]}</strong><small>{point[1]}</small></div>)}</div>
        </div>
      </section>

      <section className="process reveal" id="advantages">
        <div><p className="eyebrow">04 — {t.proof}</p><h2>{t.proofTitle}</h2><p className="processIntro">{t.proofText}</p>
          <div className="featureList">{t.features.map(x=><span key={x}>✓ {x}</span>)}</div>
        </div>
        <ol>{t.steps.map((step,i)=><li key={step}><span>0{i+1}</span><strong>{step}</strong><i>→</i></li>)}</ol>
      </section>

      <section className="factory reveal" id="factory">
        <div className="factoryVisual"><img src={`${assetBase}/products/production-line.jpg`} alt="Pengjie Rubber production line" /><div className="factoryInset"><img src={`${assetBase}/products/export-packaging.jpg`} alt="Rubber flooring prepared in export packaging" /></div><div className="factoryLabel">REAL FACTORY<br/>REAL PRODUCTION</div></div>
        <div className="factoryCopy"><p className="eyebrow">05 — {t.aboutKicker}</p><h2>{t.aboutTitle}</h2><p><strong>Pengjie Rubber Co., Ltd.</strong><br />{t.aboutText}</p>
          <div className="stats"><div><strong>{t.stat1}</strong><span>{t.stat1b}</span></div><div><strong>{t.stat2}</strong><span>{t.stat2b}</span></div><div><strong>{t.stat3}</strong><span>{t.stat3b}</span></div></div>
        </div>
      </section>

      <section className="contact reveal" id="contact">
        <p className="eyebrow">06 — {t.contactKicker}</p><div className="contactGrid"><div><h2>{t.contactTitle}</h2><p>{t.contactText}</p></div>
          <div className="contactLinks">
            <a href="https://wa.me/16842540008" target="_blank" rel="noreferrer"><span>WA</span><strong>{t.whatsapp}<small>+1 (684) 254-0008</small></strong><b>↗</b></a>
            <a href="mailto:wenhao.h@foxmail.com"><span>@</span><strong>{t.email}<small>wenhao.h@foxmail.com</small></strong><b>↗</b></a>
            <button className="contactItem" type="button" onClick={() => navigator.clipboard?.writeText("1299543733")} title="Copy WeChat ID"><span>WX</span><strong>WeChat<small>1299543733 · Click to copy</small></strong><b>＋</b></button>
            <a href="https://www.instagram.com/jayhou831143/" target="_blank" rel="noreferrer"><span>IG</span><strong>Instagram<small>@jayhou831143</small></strong><b>↗</b></a>
            <a href="https://www.facebook.com/share/1BYuQu1oay/?mibextid=wwXIfr" target="_blank" rel="noreferrer"><span>FB</span><strong>Facebook<small>Jay Hou</small></strong><b>↗</b></a>
            <small>Pengjie Rubber Co., Ltd. · Custom production · Global inquiries welcome</small>
          </div>
        </div>
      </section>
      <footer><div className="brand"><span>PJ</span><strong>PENGJIE<br />RUBBER</strong></div><p>{t.footer}</p><a href="#top">↑ TOP</a></footer>
    </main>
  );
}
