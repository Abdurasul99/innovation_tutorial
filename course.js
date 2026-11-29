/* Schilling 7e, chapters 8–13. Definitions are paraphrased. */
(() => {
  const L = (...languages) => languages;
  const chapters = [
    [9, 8, '173–198', L('Collaboration strategies','Стратегии сотрудничества','협력 전략','Hamkorlik strategiyalari')],
    [10, 9, '199–222', L('Protecting innovation','Защита инноваций','혁신 보호','Innovatsiyani himoyalash')],
    [11, 10, '225–254', L('Organizing for innovation','Организация инноваций','혁신을 위한 조직','Innovatsiyani tashkil qilish')],
    [12, 11, '255–284', L('New product development','Разработка новых продуктов','신제품 개발 과정','Yangi mahsulotni ishlab chiqish')],
    [13, 12, '285–304', L('Development teams','Команды разработки','신제품 개발팀','Ishlab chiqish jamoalari')],
    [14, 13, '305–334', L('Deployment strategy','Стратегия вывода на рынок','출시 전략','Bozorga chiqish strategiyasi')],
    [15, null, '51, 183', L('AI and innovation','ИИ и инновации','AI와 혁신','AI va innovatsiya')],
  ];
  const words = {
    firm:['🏢',L('Firm','Компания','기업','Kompaniya')],
    partner:['🤝',L('Partner','Партнёр','파트너','Hamkor')],
    resource:['🧰',L('Resource','Ресурс','자원','Resurs')],
    team:['👥',L('Team','Команда','팀','Jamoa')],
    rights:['📜',L('Rights','Права','권리','Huquqlar')],
    innovation:['💡',L('Innovation','Инновация','혁신','Innovatsiya')],
    factory:['🏭',L('Production','Производство','생산','Ishlab chiqarish')],
    design:['✏️',L('Design','Конструкция','설계','Loyiha')],
    market:['🛒',L('Market','Рынок','시장','Bozor')],
    protection:['🔐',L('Protection','Защита','보호','Himoya')],
    secret:['🗄️',L('Limited access','Ограниченный доступ','제한된 접근','Cheklangan kirish')],
    license:['📄',L('Agreement','Договор','계약','Shartnoma')],
    money:['💵',L('Revenue','Выручка','매출','Tushum')],
    customer:['👤',L('Customer','Клиент','고객','Mijoz')],
    launch:['🚀',L('Launch','Запуск','출시','Chiqarish')],
    assembly:['🧩',L('Module','Модуль','모듈','Modul')],
    network:['🌐',L('Network','Сеть','네트워크','Tarmoq')],
    test:['🔍',L('Test','Проверка','검증','Sinov')],
    choice:['🚦',L('Decision','Решение','결정','Qaror')],
    prototype:['🛠️',L('Prototype','Прототип','시제품','Prototip')],
    request:['🗣️',L('User need','Потребность клиента','고객 요구','Mijoz ehtiyoji')],
    rule:['📋',L('Rule','Правило','규칙','Qoida')],
    function:['⚙️',L('Department','Подразделение','부서','Bo‘lim')],
    lead:['🧭',L('Leader','Руководитель','리더','Rahbar')],
    review:['✅',L('Feedback','Обратная связь','피드백','Qayta aloqa')],
    failure:['⚠️',L('Failure risk','Риск отказа','고장 위험','Nosozlik xavfi')],
    price:['🏷️',L('Price','Цена','가격','Narx')],
    store:['🏪',L('Reseller','Посредник','판매 중개자','Vositachi')],
    box:['📦',L('Product','Продукт','제품','Mahsulot')],
    ai:['💻',L('AI system','Система ИИ','AI 시스템','AI tizimi')],
    info:['🗂️',L('Information','Информация','정보','Axborot')],
    old:['📀',L('Existing version','Прежняя версия','기존 버전','Eski versiya')],
    renew:['🔁',L('New version','Новая версия','새 버전','Yangi versiya')],
    allies:['🌍',L('Partners in several places','Партнёры в разных местах','여러 지역의 파트너','Turli joylardagi hamkorlar')],
  };
  const terms = [];
  const add = (week, id, page, scene, title, meaning) => terms.push({week,id,page,scene:scene.split(' '),title,meaning});

  add(9,'solo','176–178','firm resource innovation',L('Going solo','Самостоятельная разработка','독자 개발','Mustaqil ishlab chiqish'),L(
    'The firm develops alone when it has the needed capabilities or values control and secrecy enough to build them internally.',
    'Компания разрабатывает сама, когда у неё есть нужные возможности или когда контроль и секретность оправдывают создание этих возможностей внутри.',
    '역량이 이미 있거나 통제와 기밀 유지가 중요하면 필요한 역량을 내부에서 갖추고 독자 개발합니다.',
    'Firma kerakli salohiyatga ega bo‘lsa yoki nazorat va maxfiylik uni ichkarida yaratishga arziganda mustaqil ishlab chiqadi.'));
  add(9,'pool','178–179','firm partner resource',L('Resource and risk pooling','Объединение ресурсов и рисков','자원·위험 공동 부담','Resurs va xavfni birlashtirish'),L(
    'Partners contribute complementary resources and share the cost or exposure of one project.',
    'Партнёры вносят дополняющие ресурсы и делят затраты или риски одного проекта.',
    '파트너가 서로 다른 자원을 제공하고 프로젝트 비용이나 위험을 나눕니다.',
    'Hamkorlar bir-birini to‘ldiruvchi resurs qo‘shib, loyiha xarajati yoki xavfini bo‘lishadi.'));
  add(9,'alliance','180–182','firm partner innovation',L('Strategic alliance','Стратегический альянс','전략적 제휴','Strategik ittifoq'),L(
    'Firms agree to cooperate toward a strategic aim, such as sharing know-how to develop a component. A separate company is optional.',
    'Компании договариваются сотрудничать ради общей цели. Например, делятся опытом при создании модуля. Отдельная компания необязательна.',
    '기업이 부품 공동 개발처럼 전략적 목적을 위해 협력합니다. 별도 회사를 만들 수도 있습니다.',
    'Kompaniyalar modul yaratishda bilim almashish kabi strategik maqsad uchun hamkorlik qiladi. Yangi yuridik shaxs shart emas.'));
  add(9,'joint-venture','182–183','firm partner firm',L('Joint venture','Совместное предприятие','합작투자','Qo‘shma korxona'),L(
    'Partners make a significant commitment and create a jointly owned entity or venture for a shared activity.',
    'Партнёры вносят существенные ресурсы и создают предприятие, которым совместно владеют для общей деятельности.',
    '파트너가 자원을 크게 투입하고 공동 활동을 수행할 공동 소유 조직을 세웁니다.',
    'Hamkorlar muhim resurs kiritib, umumiy faoliyat uchun birgalikda egalik qiladigan korxona tuzadi.'));
  add(9,'licensing','183','rights license firm',L('Licensing','Лицензирование','라이선싱','Litsenziyalash'),L(
    'A licensor grants permission to use its technology or intellectual property under specified terms. Ownership can stay with the licensor.',
    'Правообладатель разрешает использовать технологию или другой объект интеллектуальной собственности на оговорённых условиях. Владение может остаться у него.',
    '권리자가 정해진 조건으로 기술이나 지식재산 사용을 허락합니다. 권리 자체는 권리자에게 남을 수 있습니다.',
    'Huquq egasi texnologiya yoki intellektual mulkdan kelishilgan shartlarda foydalanishga ruxsat beradi. Egalik o‘zida qolishi mumkin.'));
  add(9,'outsourcing','184','firm license factory',L('Outsourcing','Аутсорсинг','아웃소싱','Autsorsing'),L(
    'A firm contracts an external provider to perform an activity, such as manufacturing, that the firm could otherwise organize itself.',
    'Компания поручает внешнему исполнителю отдельную работу, например производство, которую могла бы организовать у себя.',
    '기업이 직접 운영할 수도 있는 생산 등 특정 활동을 외부 업체에 맡깁니다.',
    'Firma ishlab chiqarish kabi o‘zi tashkil qilishi mumkin bo‘lgan ishni tashqi ijrochiga topshiradi.'));
  add(9,'consortium','185','allies network innovation',L('Collective research organization','Коллективная исследовательская организация','공동 연구 조직','Jamoaviy tadqiqot tashkiloti'),L(
    'Several organizations combine resources to pursue research or development that serves their shared interests.',
    'Несколько организаций объединяют ресурсы для исследований или разработок, полезных всем участникам.',
    '여러 조직이 공통 관심사의 연구나 개발을 위해 자원을 결합합니다.',
    'Bir nechta tashkilot umumiy manfaatli izlanish yoki ishlanma uchun resurslarini birlashtiradi.'));
  add(9,'partner-fit','188–189','resource partner choice',L('Resource fit and strategic fit','Соответствие ресурсов и целей партнёров','자원 적합성과 전략 적합성','Resurs va strategik moslik'),L(
    'Resource fit asks whether partners contribute what the project needs. Strategic fit asks whether their goals and arrangements can work together.',
    'Соответствие ресурсов показывает, дают ли партнёры всё нужное проекту. Стратегическое соответствие показывает, совместимы ли их цели и подходы к работе.',
    '자원 적합성은 파트너가 필요한 자원을 주는지, 전략 적합성은 목표와 협력 방식이 맞는지를 봅니다.',
    'Resurs mosligi loyiha uchun kerakli hissa bormi deb so‘raydi. Strategik moslik esa maqsad va hamkorlik tartibi mos keladimi, shuni tekshiradi.'));
  add(9,'governance','192–193','license rule review',L('Partner governance','Управление отношениями с партнёром','파트너 관계 거버넌스','Hamkorlikni boshqarish'),L(
    'Partners define contributions, rights, dispute handling and how performance will be monitored. Contracts and repeated relationships can support cooperation.',
    'Партнёры закрепляют вклады, права, порядок решения споров и контроль результата. Сотрудничество поддерживают договоры и устойчивые отношения.',
    '기여, 권리, 분쟁 처리와 성과 점검 방법을 정합니다. 계약과 장기 관계가 협력을 뒷받침합니다.',
    'Hamkorlar hissa, huquq, nizo yechimi va nazoratni belgilaydi. Shartnoma hamda uzoq aloqa hamkorlikni qo‘llaydi.'));

  add(10,'appropriability','202–203','innovation protection money',L('Appropriability','Способность удержать отдачу от инновации','혁신 수익 전유 가능성','Innovatsiyadan daromadni o‘zlashtirish'),L(
    'How much of the value created by an innovation the innovator can capture. Ease of imitation and strength of protection matter.',
    'Какая часть созданной инновацией ценности достанется разработчику. Важны трудность копирования и сила защиты.',
    '혁신이 만든 가치 중 혁신자가 확보할 수 있는 정도입니다. 모방 난이도와 보호 수단이 영향을 줍니다.',
    'Innovator yaratgan qiymatning qancha qismini o‘zida qoldira olishi. Nusxalash qiyinligi va himoya bunga ta’sir qiladi.'));
  add(10,'patent','203–208','innovation rights protection',L('Patent','Патент','특허','Patent'),L(
    'A time-limited right to exclude others from specified uses of a disclosed invention, subject to the jurisdiction and type of patent.',
    'Ограниченное по времени право запрещать определённое использование раскрытого изобретения. Условия зависят от страны и вида патента.',
    '공개한 발명을 특정 방식으로 사용하는 행위를 일정 기간 배제할 권리입니다. 세부 조건은 관할과 특허 유형에 따라 다릅니다.',
    'Oshkor qilingan ixtironing muayyan ishlatilishini cheklash huquqi. Muddati, hududi va patent turi ahamiyatli.'));
  add(10,'trademark','208–209','box rights market',L('Trademark and service mark','Товарный знак и знак обслуживания','상표와 서비스표','Tovar va xizmat belgisi'),L(
    'A recognizable sign that tells buyers who supplies a product or service, such as a distinctive name or logo.',
    'Отличительный знак, который показывает покупателю, от кого товар или услуга. Это может быть название или логотип.',
    '이름이나 로고처럼 상품 또는 서비스의 출처를 식별하게 하는 표지입니다.',
    'Mahsulot yoki xizmat manbasini ko‘rsatadigan nom, logo yoki boshqa ajratuvchi belgi.'));
  add(10,'copyright','209–210','design rights protection',L('Copyright','Авторское право','저작권','Mualliflik huquqi'),L(
    'Protects the expression of an original work, such as the written code or text. The underlying idea is a separate matter.',
    'Защищает форму выражения оригинального произведения, например написанный код или текст. Идея сама по себе рассматривается отдельно.',
    '작성된 코드나 글처럼 저작물의 구체적인 표현을 보호합니다. 기초 아이디어는 별개입니다.',
    'Yozilgan kod yoki matn kabi asarning ifoda shaklini himoya qiladi. Asosidagi g‘oya alohida masala.'));
  add(10,'trade-secret','210–211','info secret firm',L('Trade secret','Коммерческая тайна','영업비밀','Tijorat siri'),L(
    'Valuable, nonpublic know-how kept secret through reasonable precautions. Independent discovery or lawful reverse engineering can undermine exclusivity.',
    'Ценное непубличное знание, доступ к которому разумно ограничивают. Независимое открытие или законное обратное проектирование может устранить исключительность.',
    '비공개이고 가치 있는 노하우를 보호 조치로 비밀 유지합니다. 독자 발견이나 적법한 역설계로 독점성이 약해질 수 있습니다.',
    'Qimmatli, oshkor qilinmagan bilim himoya choralari bilan sir saqlanadi. Mustaqil kashf yoki qonuniy teskari muhandislik uning yagonaligini susaytiradi.'));
  add(10,'proprietary','212–215','firm rights protection',L('Wholly proprietary system','Полностью закрытая система','완전 독점 시스템','To‘liq yopiq tizim'),L(
    'The owner keeps tight control of the technology and who may produce it, extending control over the way it is used.',
    'Владелец сохраняет строгий контроль над технологией, кругом производителей и условиями использования.',
    '소유자가 핵심 기술, 생산권과 사용 방식을 강하게 통제하는 체계입니다.',
    'Ega texnologiya, uni ishlab chiqarish huquqi va foydalanish tartibini qattiq nazorat qiladi.'));
  add(10,'open-system','212–215','innovation network market',L('Wholly open system','Полностью открытая система','완전 개방 시스템','To‘liq ochiq tizim'),L(
    'Other organizations can access, use and build on a technology without the tight ownership restrictions of a proprietary system.',
    'Другие организации получают широкий доступ, могут использовать технологию и разрабатывать на её основе собственные решения.',
    '다른 조직도 기술에 접근해 사용하고 이를 바탕으로 개발할 수 있는 체계입니다.',
    'Boshqa tashkilotlar texnologiyaga keng kirib, undan foydalanishi va uning ustiga yechim qurishi mumkin.'));
  add(10,'diffusion','214–218','innovation allies market',L('Protection–diffusion trade-off','Компромисс между защитой и распространением','보호와 확산의 상충관계','Himoya va tarqalish murosasi'),L(
    'Tighter protection can help capture returns. Wider diffusion can attract complementary products and help a design become the market standard.',
    'Сильнее защищая технологию, компания может удержать больше отдачи. Широкое распространение привлекает дополняющие продукты и помогает закрепить стандарт.',
    '강한 보호로 수익을 확보할 수 있습니다. 넓은 확산은 보완재와 표준 채택을 촉진할 수 있습니다.',
    'Kuchli himoya daromadni saqlaydi. Keng tarqalish qo‘shimcha mahsulotlarni jalb qilib, standart bo‘lishga yordam beradi.'));

  add(11,'centralization','231–232','function lead choice',L('Centralization','Централизация','집권화','Markazlashtirish'),L(
    'Decision authority is concentrated at the top, or activities are concentrated at one location, depending on the dimension being studied.',
    'Полномочия по решениям сосредоточены наверху либо сами операции собраны в одном месте. Уточняй, какой вид централизации обсуждают.',
    '의사결정 권한이 상층부에 모이거나 활동이 한 장소에 집중되는 정도입니다. 어느 차원인지 확인합니다.',
    'Qaror huquqi yuqorida yoki ishlar bitta joyda jamlanadi. Qaysi o‘lchov nazarda tutilganini aniqlang.'));
  add(11,'formalization','232–233','firm rule team',L('Formalization','Формализация','공식화','Rasmiylashtirish'),L(
    'The degree to which rules, procedures and instructions explicitly prescribe employees’ behavior.',
    'Степень, в которой правила, процедуры и инструкции явно задают действия сотрудников.',
    '규칙과 절차, 지침이 직원의 행동을 명시적으로 정하는 정도입니다.',
    'Qoida, tartib va ko‘rsatmalar xodim harakatini qanchalik aniq belgilashi.'));
  add(11,'standardization','232–233','function rule factory',L('Standardization','Стандартизация','표준화','Standartlashtirish'),L(
    'The degree to which tasks are performed in a uniform, repeatable way. Uniform work may be carried out with or without a written rule.',
    'Степень единообразия выполнения задач. Работу могут выполнять одним и тем же способом даже без письменной инструкции.',
    '업무를 일관되고 반복 가능한 방식으로 수행하는 정도입니다. 문서 규칙이 없어도 일관되게 수행할 수 있습니다.',
    'Ishlar bir xil, takrorlanadigan usulda bajarilishi darajasi. Yozma qoidasiz ham bir xillik bo‘lishi mumkin.'));
  add(11,'mechanistic','233–235','lead rule function',L('Mechanistic structure','Механистическая структура','기계적 구조','Mexanistik tuzilma'),L(
    'A rigid hierarchy with specialized duties and strong procedures, suited to control and repeatable operations.',
    'Жёсткая иерархия со специализированными ролями и строгими процедурами, удобная для контроля и повторяемой работы.',
    '전문화된 역할과 강한 절차를 갖춘 위계 구조로 통제와 반복 업무에 적합합니다.',
    'Ixtisoslashgan vazifalar va qattiq tartibli iyerarxiya. Nazorat va takroriy ishga mos.'));
  add(11,'organic','233–235','team network innovation',L('Organic structure','Органическая структура','유기적 구조','Organik tuzilma'),L(
    'Flexible roles, lateral communication and more distributed authority help teams respond to new problems.',
    'Гибкие роли, связь напрямую между коллегами и распределённые полномочия помогают реагировать на новые задачи.',
    '유연한 역할, 수평 소통과 분산 권한으로 새로운 문제에 대응합니다.',
    'Moslashuvchan vazifalar, gorizontal aloqa va tarqoq vakolat yangi muammolarga javob berishga yordam beradi.'));
  add(11,'ambidextrous','235–237','factory firm innovation',L('Ambidextrous organization','Амбидекстричная организация','양손잡이 조직','Ikki yo‘nalishli tashkilot'),L(
    'The organization supports both exploration of new ideas and efficient use of what already works. The two activities may need different structures.',
    'Организация одновременно исследует новое и эффективно использует уже работающие решения. Для этого могут понадобиться разные структуры.',
    '새로운 가능성 탐색과 기존 역량의 효율적 활용을 함께 지원하는 조직입니다. 각각 다른 구조를 둘 수 있습니다.',
    'Tashkilot yangi g‘oyalarni izlaydi va amaldagi yechimlardan samarali foydalanadi. Ikkalasiga turli tuzilma kerak bo‘lishi mumkin.'));
  add(11,'modularity','237–238','assembly design box',L('Modularity','Модульность','모듈성','Modullik'),L(
    'A product is divided into components connected through defined interfaces, so one component can be changed with limited redesign elsewhere.',
    'Продукт делят на компоненты с заданными интерфейсами. Один модуль можно изменить с ограниченной переделкой остальных.',
    '정해진 인터페이스로 연결되는 부품으로 제품을 나누어, 다른 부분의 큰 변경 없이 한 모듈을 교체할 수 있게 합니다.',
    'Mahsulot belgilangan interfeysli qismlarga bo‘linadi. Bitta modul o‘zgarsa, boshqasini ko‘p qayta loyihalash kerak emas.'));
  add(11,'loose-coupling','238–241','team assembly network',L('Loosely coupled organization','Слабо связанная организация','느슨하게 결합된 조직','Zaif bog‘langan tashkilot'),L(
    'Units coordinate through agreed interfaces or objectives while keeping autonomy over how they perform their own work.',
    'Подразделения согласуют интерфейсы или цели и сохраняют самостоятельность в том, как выполняют свою работу.',
    '조직 단위가 인터페이스나 목표는 공유하지만, 자체 업무 수행 방식에 자율성을 갖습니다.',
    'Bo‘linmalar maqsad yoki interfeysni kelishadi, o‘z ish usulini mustaqil tanlaydi.'));
  add(11,'cross-border','244–247','allies network innovation',L('Managing innovation across borders','Управление инновациями в разных странах','국경을 넘는 혁신 관리','Chegaralararo innovatsiya boshqaruvi'),L(
    'International firms decide which work to centralize, what local units should adapt, and how useful discoveries move across locations.',
    'Международная компания решает, что делать централизованно, что адаптировать на местах и как переносить удачные решения между странами.',
    '국제 기업은 무엇을 중앙에서 할지, 현지에서 조정할지, 유용한 발견을 다른 지역에 어떻게 공유할지 정합니다.',
    'Xalqaro firma nimani markazda bajarish, nimani mahalliy moslash va topilmalarni joylar orasida qanday uzatishni belgilaydi.'));

  add(12,'npd-goals','258–260','request prototype test',L('Development objectives','Цели разработки','개발 목표','Ishlab chiqish maqsadlari'),L(
    'Meet customer needs, shorten development cycle time and control development spending. Improving one objective can create pressure on another.',
    'Разработка должна отвечать потребностям клиента, укладываться в срок и держать затраты под контролем. Улучшение одного показателя может усложнить другой.',
    '고객 요구 충족, 개발 시간 단축, 개발비 통제의 세 가지 목표가 있습니다. 한 목표의 개선이 다른 목표에 부담이 될 수 있습니다.',
    'Mijoz talabiga moslik, ishlab chiqish muddatini qisqartirish va xarajatni boshqarish. Birining yaxshilanishi boshqasiga bosim qilishi mumkin.'));
  add(12,'parallel','260–262','design prototype factory',L('Partly parallel development','Частично параллельная разработка','부분 병렬 개발','Qisman parallel ishlab chiqish'),L(
    'A later activity begins before earlier work fully ends. This saves time when coordination works, but a late design change can create rework.',
    'Следующую работу начинают до завершения предыдущей. При хорошей координации это экономит время. Позднее изменение конструкции может потребовать переделки.',
    '이전 단계가 끝나기 전에 다음 단계에 착수합니다. 조정이 잘되면 시간이 줄지만 늦은 설계 변경은 재작업을 만들 수 있습니다.',
    'Keyingi ish avvalgisi tugamasdan boshlanadi. Muvofiqlash yaxshi bo‘lsa vaqt tejaladi, kech o‘zgarish qayta ish keltiradi.'));
  add(12,'champion','263–265','lead innovation resource',L('Project champion','Сторонник проекта внутри компании','프로젝트 챔피언','Loyiha tarafdori'),L(
    'An influential person advocates for a project, overcomes resistance and helps obtain resources. Commitment can also make it hard to stop a weak project.',
    'Влиятельный сотрудник продвигает проект, преодолевает сопротивление и помогает получить ресурсы. Сильная личная приверженность может помешать вовремя закрыть слабый проект.',
    '영향력 있는 사람이 프로젝트를 지지하고 저항을 넘으며 자원을 확보합니다. 과도한 헌신은 약한 프로젝트의 중단을 어렵게 할 수 있습니다.',
    'Ta’sirli kishi loyihani himoya qiladi, qarshilikni yengadi va resurs topadi. Haddan tashqari sadoqat zaif loyihani to‘xtatishni qiyinlashtiradi.'));
  add(12,'lead-user','265–266','customer request prototype',L('Lead user','Опережающий пользователь','선도 사용자','Ilg‘or foydalanuvchi'),L(
    'A user who experiences needs ahead of the broader market and stands to gain substantially from a solution, making the user a source of concepts.',
    'Пользователь сталкивается с потребностью раньше массового рынка и существенно выиграет от решения. Поэтому он может предложить перспективную идею.',
    '시장의 다수보다 먼저 문제를 경험하고 해결의 이득이 큰 사용자로, 제품 아이디어의 원천이 됩니다.',
    'Bozorning ko‘pchiligidan oldin ehtiyojga duch keladigan va yechimdan katta naf ko‘radigan foydalanuvchi. U mahsulot g‘oyasini bera oladi.'));
  add(12,'supplier-involvement','266','partner design factory',L('Early supplier involvement','Раннее подключение поставщика','공급업체 조기 참여','Yetkazuvchini erta jalb qilish'),L(
    'Suppliers join development early enough to advise on materials, component capabilities and how the design can be made.',
    'Поставщика подключают заранее, чтобы учесть его знания о материалах, компонентах и производимости конструкции.',
    '공급업체가 일찍 참여해 재료, 부품 역량과 제조 가능성에 의견을 줍니다.',
    'Yetkazuvchi erta qo‘shilib, material, qismlar va loyihani tayyorlash imkoniyati haqida maslahat beradi.'));
  add(12,'crowdsourcing','266–268','firm network design',L('Crowdsourcing','Краудсорсинг','크라우드소싱','Kraudsorsing'),L(
    'An organization opens a challenge to a broad outside crowd and uses contributed ideas or solutions.',
    'Организация выносит задачу на широкую внешнюю аудиторию и использует идеи или решения участников.',
    '조직이 넓은 외부 집단에 과제를 공개하고 제안된 아이디어나 해결책을 활용합니다.',
    'Tashkilot masalani keng tashqi guruhga ochadi va ulardan kelgan g‘oya yoki yechimdan foydalanadi.'));
  add(12,'stage-gate','268–270','prototype choice launch',L('Stage-gate process','Разработка по этапам с контрольными точками','스테이지 게이트 과정','Bosqich va nazorat nuqtasi'),L(
    'Development is divided into stages. At each gate reviewers judge evidence and decide whether to continue, stop, hold or rework.',
    'Разработку делят на этапы. В контрольной точке по результатам решают продолжить, остановить, отложить или переделать.',
    '개발을 여러 단계로 나눕니다. 각 게이트에서 결과를 검토해 진행, 중단, 보류 또는 재작업을 결정합니다.',
    'Ish bosqichlarga bo‘linadi. Har nazoratda dalillar ko‘rilib, davom etish, to‘xtash, kutish yoki qayta ishlash tanlanadi.'));
  add(12,'qfd','271–273','request design test',L('Quality function deployment','Развёртывание функции качества (QFD)','품질기능전개 (QFD)','Sifat funksiyasini yoyish (QFD)'),L(
    'The House of Quality translates customer wants into design characteristics and highlights which engineering choices support those wants.',
    '«Дом качества» переводит пожелания клиентов в технические характеристики и показывает, какие инженерные решения влияют на эти пожелания.',
    '품질의 집은 고객 요구를 설계 특성으로 옮기고, 어떤 기술 선택이 요구를 뒷받침하는지 보여 줍니다.',
    'Sifat uyi mijoz istagini texnik belgiga aylantiradi va qaysi muhandislik tanlovi istakka xizmat qilishini ko‘rsatadi.'));
  add(12,'dfm','273','design assembly factory',L('Design for manufacturing','Проектирование с учётом производства','제조를 고려한 설계','Ishlab chiqarishga mos loyihalash'),L(
    'Design choices account for the realities of production early, for example using fewer distinct parts to make assembly simpler.',
    'Производственные ограничения учитывают ещё в конструкции. Например, уменьшают число разных деталей, чтобы упростить сборку.',
    '설계 초기에 제조 제약을 고려합니다. 예를 들어 부품 종류를 줄여 조립을 쉽게 합니다.',
    'Loyiha boshidan ishlab chiqarish cheklovlarini hisobga oladi. Masalan yig‘ishni yengillatish uchun detal turlari kamayadi.'));
  add(12,'fmea','273–276','design failure test',L('Failure modes and effects analysis','Анализ видов и последствий отказов (FMEA)','고장 형태 및 영향 분석 (FMEA)','Nosozlik turlari va oqibatlari tahlili (FMEA)'),L(
    'List ways a component or process could fail, trace the effects and prioritize prevention by severity, likelihood and detectability.',
    'Выяви возможные отказы, проследи последствия и расставь приоритеты профилактики по тяжести, вероятности и обнаруживаемости.',
    '가능한 고장과 영향을 찾고 심각도, 발생 가능성, 검출 가능성으로 예방 우선순위를 정합니다.',
    'Mumkin nosozlik va oqibatlarni topib, og‘irlik, ehtimol va aniqlanishiga ko‘ra profilaktikani ustuvorlang.'));
  add(12,'agile','255–258','request prototype review',L('Agile development','Гибкая разработка','애자일 개발','Moslashuvchan ishlab chiqish'),L(
    'Work is split into short cycles. Teams deliver and evaluate increments, then adjust priorities using feedback.',
    'Работу делят на короткие циклы. Команда выдаёт работающие части, получает обратную связь и меняет приоритеты.',
    '작업을 짧은 주기로 나눠 일부 기능을 제공·평가하고 피드백으로 우선순위를 조정합니다.',
    'Ish qisqa sikllarga bo‘linadi. Jamoa ishlaydigan qismlarni chiqarib, fikr oladi va ustuvorlikni moslaydi.'));
  add(12,'cad-cae-cam','276–277','design test factory',L('CAD, CAE and CAM','CAD, CAE и CAM','CAD, CAE, CAM','CAD, CAE va CAM'),L(
    'CAD creates or edits a design, CAE analyzes engineering behavior and CAM uses the design to plan or control manufacturing.',
    'CAD создаёт цифровую конструкцию. CAE анализирует её инженерные свойства. CAM использует проект для планирования или управления изготовлением.',
    'CAD는 설계, CAE는 공학적 거동 분석, CAM은 설계 기반 제조 계획·제어에 쓰입니다.',
    'CAD loyihani yaratadi, CAE muhandislik xususiyatini tahlil qiladi, CAM ishlab chiqarishni rejalaydi yoki boshqaradi.'));

  add(13,'cross-functional','289–293','function team innovation',L('Cross-functional team','Межфункциональная команда','부서 횡단 팀','Ko‘p funksiyali jamoa'),L(
    'People from functions such as engineering, production and marketing combine different knowledge to develop the same product.',
    'Инженеры, производство и маркетинг объединяют разные знания для разработки одного продукта.',
    '공학, 생산, 마케팅 등 다른 부서 출신이 각자의 지식을 합쳐 같은 제품을 개발합니다.',
    'Muhandislik, ishlab chiqarish va marketing xodimlari bitta mahsulot uchun bilimlarini birlashtiradi.'));
  add(13,'social-loafing','289–291','team function failure',L('Social loafing','Социальная леность','사회적 태만','Jamoada individual harakatning susayishi'),L(
    'An individual puts in less effort in a group, especially when the individual contribution is hard to identify.',
    'Участник прилагает меньше усилий в группе, особенно когда трудно заметить его личный вклад.',
    '개인 기여가 잘 구분되지 않을 때 집단 속에서 개인이 노력을 덜 하는 현상입니다.',
    'Ayniqsa shaxsiy hissa ko‘rinmasa, odam guruhda kamroq harakat qiladi.'));
  add(13,'functional-team','293','function function lead',L('Functional team','Функциональная команда','기능별 팀','Funksional jamoa'),L(
    'Members remain in their functional departments. Managers coordinate across departments and the team has no dedicated cross-functional project leader.',
    'Участники остаются в своих подразделениях. Работу между отделами координируют их руководители, отдельного руководителя межфункционального проекта нет.',
    '구성원이 각 기능 부서에 남습니다. 부서장이 조정하며 전담 부서 횡단 프로젝트 리더는 없습니다.',
    'A’zolar bo‘limlarida qoladi. Bo‘lim rahbarlari muvofiqlashtiradi, alohida loyiha rahbari yo‘q.'));
  add(13,'lightweight-team','293–295','function lead team',L('Lightweight team','Лёгкая проектная команда','경량급 팀','Yengil loyiha jamoasi'),L(
    'A project manager coordinates people across functions, but authority and evaluation still primarily belong to their functional managers.',
    'Координатор связывает участников из разных отделов, а основные полномочия и оценка работы остаются у руководителей подразделений.',
    '프로젝트 관리자가 부서 간 업무를 조정하지만 주요 권한과 인사 평가는 기능 부서장에게 남습니다.',
    'Loyiha rahbari bo‘limlararo ishni muvofiqlashtiradi, asosiy vakolat va baholash bo‘lim boshliqlarida qoladi.'));
  add(13,'heavyweight-team','295','function team lead',L('Heavyweight team','Тяжёлая проектная команда','중량급 팀','Kuchli loyiha jamoasi'),L(
    'A high-status project manager has direct authority, and core people are assigned to the project, typically full-time.',
    'Влиятельный руководитель проекта имеет прямые полномочия. Ключевых участников обычно выделяют на проект на полный рабочий день.',
    '지위가 높은 프로젝트 관리자가 직접 권한을 가지며 핵심 인력이 보통 전일제로 배정됩니다.',
    'Yuqori mavqeli loyiha rahbari bevosita vakolatli. Asosiy a’zolar odatda to‘liq vaqt ajratiladi.'));
  add(13,'autonomous-team','295–296','firm team choice',L('Autonomous team','Автономная команда','자율 팀','Avtonom jamoa'),L(
    'A dedicated team is separated from normal functional structures and has broad discretion over project decisions and operating rules.',
    'Выделенная команда отделена от обычной структуры и самостоятельно принимает многие проектные решения и определяет правила работы.',
    '전담팀이 기존 기능 구조에서 분리되어 프로젝트 결정과 운영 방식에 넓은 재량을 가집니다.',
    'Ajratilgan jamoa odatdagi bo‘limlardan mustaqil bo‘lib, loyiha qarorlari va ish qoidalarini keng belgilaydi.'));
  add(13,'team-charter','296–298','lead rule team',L('Team charter','Устав команды','팀 헌장','Jamoa nizomi'),L(
    'A document clarifies the team’s mission, authority and objectives, so members and sponsors share expectations.',
    'Документ фиксирует задачу команды, полномочия и цели, чтобы участники и спонсоры одинаково понимали ожидания.',
    '팀의 임무, 권한, 목표를 분명히 하여 구성원과 후원자가 기대를 공유하도록 하는 문서입니다.',
    'Jamoa vazifasi, vakolati va maqsadini aniqlovchi hujjat. A’zolar va homiylar kutuvni bir xil tushunadi.'));
  add(13,'virtual-team','298–301','allies network team',L('Virtual team','Виртуальная команда','가상 팀','Virtual jamoa'),L(
    'A dispersed team uses communication technologies to collaborate. Clear routines and trust make coordination easier.',
    'Распределённая команда работает через средства связи. Ясные правила общения и доверие упрощают координацию.',
    '분산된 구성원이 통신 기술로 협력합니다. 명확한 소통 방식과 신뢰가 조정을 돕습니다.',
    'Tarqoq a’zolar aloqa texnologiyalari orqali ishlaydi. Aniq aloqa tartibi va ishonch muvofiqlashni yengillashtiradi.'));

  add(14,'launch-timing','315–316','test market launch',L('Strategic launch timing','Стратегический выбор момента запуска','전략적 출시 시점','Strategik chiqarish vaqti'),L(
    'A firm times launch around demand, readiness of production and complements, and competitors’ actions.',
    'Момент запуска выбирают с учётом спроса, готовности производства и дополняющих продуктов, а также действий конкурентов.',
    '수요, 생산과 보완재의 준비 상태, 경쟁사 활동을 고려해 출시 시점을 정합니다.',
    'Chiqarish vaqti talab, ishlab chiqarish va qo‘shimcha mahsulot tayyorligi hamda raqib harakatiga qarab tanlanadi.'));
  add(14,'cannibalization','316–317','old renew money',L('Cannibalization','Каннибализация продаж','매출 잠식','O‘z mahsuloti savdosini tortib olish'),L(
    'Sales of a new product replace some sales of the firm’s existing product. Launching anyway may defend the firm against rivals.',
    'Часть продаж нового продукта приходится на покупателей, которые иначе взяли бы прежний продукт той же компании. Запуск всё равно может помочь удержать рынок у конкурентов.',
    '신제품 판매가 자사의 기존 제품 판매 일부를 대체합니다. 출시를 감수하면 경쟁사에 시장을 내주는 것을 막을 수 있습니다.',
    'Yangi mahsulot sotuvining bir qismi o‘sha firmaning eski mahsuloti sotuvini almashtiradi. Chiqarish raqibga bozorni berib qo‘ymasligi mumkin.'));
  add(14,'backward-compatibility','317–319','old renew customer',L('Backward compatibility','Обратная совместимость','하위 호환성','Orqaga moslik'),L(
    'A new version can work with previous products, content or complements, reducing the cost of moving to it.',
    'Новая версия работает с прежними продуктами, контентом или дополнениями. Переход обходится пользователю дешевле.',
    '새 버전이 이전 제품, 콘텐츠 또는 보완재와 작동하여 전환 비용을 줄입니다.',
    'Yangi versiya avvalgi mahsulot, kontent yoki qo‘shimchalar bilan ishlaydi. O‘tish xarajati kamayadi.'));
  add(14,'skimming','319–321','innovation price money',L('Skimming pricing','Стратегия высокой стартовой цены','초기 고가 전략','Yuqori boshlang‘ich narx'),L(
    'A high launch price captures more from buyers willing to pay early. Later reductions can reach more price-sensitive buyers.',
    'Высокая цена на старте приносит больше с покупателей, готовых платить за ранний доступ. Позднее снижение расширяет аудиторию.',
    '초기 고가로 먼저 구매할 의사가 큰 고객에게서 수익을 확보합니다. 이후 인하로 가격에 민감한 고객에게 다가갑니다.',
    'Yuqori start narxi erta to‘lashga tayyor mijozdan ko‘proq daromad beradi. Keyin pasaytirish narxga sezgir mijozni yetkazadi.'));
  add(14,'penetration','319–321','price customer network',L('Penetration pricing','Стратегия низкой стартовой цены','침투 가격 전략','Past boshlang‘ich narx'),L(
    'A low initial price accelerates adoption and can grow an installed base or market share.',
    'Низкая стартовая цена ускоряет принятие и может помочь нарастить базу пользователей или долю рынка.',
    '낮은 초기 가격으로 채택을 빠르게 늘려 사용자 기반이나 시장점유율을 키웁니다.',
    'Past start narxi qabulni tezlatib, foydalanuvchi bazasi yoki bozor ulushini o‘stirishi mumkin.'));
  add(14,'direct-sales','321–323','firm box customer',L('Direct selling','Прямые продажи','직접 판매','Bevosita savdo'),L(
    'The producer sells to buyers itself, gaining control and customer contact while taking on selling and distribution work.',
    'Производитель сам продаёт покупателю. Он получает контроль и прямую связь с клиентами, одновременно беря на себя продажи и доставку.',
    '생산자가 고객에게 직접 판매해 통제와 접점을 확보하지만 판매·유통 업무도 맡습니다.',
    'Ishlab chiqaruvchi mijozga o‘zi sotadi. Aloqa va nazoratni oladi, savdo va tarqatish ishini ham o‘z zimmasiga yuklaydi.'));
  add(14,'intermediaries','321–325','firm store customer',L('Distribution through intermediaries','Распределение через посредников','중개상을 통한 유통','Vositachilar orqali tarqatish'),L(
    'Wholesalers, distributors or retailers help reach more buyers and provide local services, in exchange for a share of the economics or control.',
    'Оптовики, дистрибьюторы и магазины расширяют охват и оказывают местные услуги. Производитель делится маржой или частью контроля.',
    '도매상·유통사·소매상이 고객 접근과 현지 서비스를 돕는 대신 마진이나 통제의 일부를 가져갑니다.',
    'Ulgurji, distributor yoki do‘kon ko‘proq mijozga yetadi va mahalliy xizmat beradi. Marja yoki nazoratning bir qismi unga o‘tadi.'));
  add(14,'marketing-mix','325–327','firm info customer',L('Marketing communication methods','Способы маркетинговой коммуникации','마케팅 커뮤니케이션 수단','Marketing aloqa usullari'),L(
    'Advertising, promotions and publicity or public relations can generate awareness, trial and expectations through different channels.',
    'Реклама, стимулирование продаж и связи с общественностью разными способами создают известность, побуждают попробовать продукт и формируют ожидания.',
    '광고, 판촉, 홍보는 서로 다른 경로로 인지도와 체험을 늘리고 기대를 형성합니다.',
    'Reklama, aksiya va jamoatchilik bilan aloqalar turli kanal orqali xabardorlik, sinab ko‘rish va kutuvni shakllantiradi.'));
  add(14,'adopters','327–329','innovation customer market',L('Targeting adopter categories','Маркетинг для разных групп покупателей','채택자 집단별 마케팅','Qabul qiluvchi guruhlarga mos marketing'),L(
    'The same message will not reach everyone. Early adopters may respond to novelty, while later buyers often want proven value and support.',
    'Один посыл подходит не всем. Ранние покупатели могут ценить новизну, а более поздние чаще хотят доказанной пользы и поддержки.',
    '같은 메시지로 모든 집단에 다가가기 어렵습니다. 조기 채택자는 새로움을, 후기 구매자는 검증과 지원을 중시하는 경우가 많습니다.',
    'Bitta xabar barchaga mos emas. Erta mijoz yangilikni, kechroq xaridor isbotlangan foyda va yordamni ko‘proq izlaydi.'));
  add(14,'expectations','329–332','info customer network',L('Shaping perceptions and expectations','Формирование восприятия и ожиданий','인식과 기대 형성','Idrok va kutuvni shakllantirish'),L(
    'Launch communication can change perceived quality and expected future adoption, especially when the usefulness of a product depends on who else adopts it.',
    'Коммуникация на запуске влияет на воспринимаемое качество и ожидания о популярности. Это особенно важно, когда польза продукта зависит от других пользователей.',
    '출시 메시지가 지각된 품질과 향후 채택 기대를 바꿉니다. 다른 사용자의 채택이 효용에 영향을 줄 때 특히 중요합니다.',
    'Chiqarish xabari idrok etilgan sifat va kelgusi qabul kutuvini o‘zgartiradi. Foyda boshqa foydalanuvchiga bog‘liq bo‘lsa ayniqsa muhim.'));

  add(15,'ai-competence','51','info ai customer',L('AI and competence change','ИИ и изменение компетенций','AI와 역량 변화','AI va salohiyat o‘zgarishi'),L(
    'Schilling’s examples show platforms using data and algorithmic matching to perform parts of work that relied on the knowledge and relationships of human intermediaries.',
    'В примерах Schilling платформы используют данные и алгоритмический подбор, чтобы выполнить часть работы, которая раньше опиралась на знания и связи посредников.',
    'Schilling의 사례에서 플랫폼은 데이터와 알고리즘 매칭으로 중개인의 지식과 인맥에 의존하던 업무 일부를 수행합니다.',
    'Schilling misolida platforma ma’lumot va algoritmik moslash bilan vositachining bilimi hamda aloqasiga tayangan ishning qismini bajaradi.'));
  add(15,'ai-collaboration','183','partner ai prototype',L('An AI collaboration example','Пример сотрудничества в области ИИ','AI 협력 사례','AI hamkorligi misoli'),L(
    'In the book, Tencent and Changan formed a joint venture to develop connected autonomous-driving technology that uses AI. This is an application of chapter 8.',
    'В книге Tencent и Changan создают совместное предприятие для разработки подключённой технологии автономного вождения с ИИ. Это применение темы главы 8.',
    '교재의 Tencent와 Changan은 AI를 사용하는 연결형 자율주행 기술을 위해 합작 조직을 결성했습니다. 8장의 적용 사례입니다.',
    'Kitobda Tencent va Changan AI ishlatadigan ulangan avtonom haydash texnologiyasi uchun qo‘shma korxona tuzgan. Bu 8-bob qo‘llanmasi.'));

  window.INNOVATION_COURSE = { chapters, terms, words };
})();
