const translations = {
  ru: {
    nav: { home:'Главная', about:'О компании', production:'Производство', ecology:'Экология', news:'Новости', contacts:'Контакты', career:'Карьера' },
    hero_title: 'Калтанский угольный разрез',
    hero_sub: 'Филиал АО «Угольная компания «Кузбассразрезуголь»»',
    hero_btn: 'Подробнее о компании',
    stats_years: 'лет на рынке', stats_vol: 'млн т угля в год', stats_emp: 'сотрудников', stats_area: 'га горного отвода',
    about_title: 'О компании',
    about_p1: 'Калтанский угольный разрез — одно из крупнейших угледобывающих предприятий Кузбасса, расположенное в г. Осинники Кемеровской области. Предприятие ведёт открытую добычу каменного угля марок Д и ДГ с 1964 года.',
    about_p2: 'Входит в состав АО «Угольная компания «Кузбассразрезуголь»» — одного из лидеров угольной отрасли России, добывающего более 43 млн тонн угля ежегодно.',
    about_link: 'Читать далее',
    news_title: 'Последние новости',
    news1_title: 'Рекордный объём добычи в 2024 году',
    news1_date: '15 марта 2025',
    news1_text: 'Калтанский угольный разрез установил новый производственный рекорд, добыв свыше 6,5 млн тонн угля за 2024 год.',
    news2_title: 'Новое горнотранспортное оборудование',
    news2_date: '28 февраля 2025',
    news2_text: 'В эксплуатацию введены два новых экскаватора ЭКГ-20 и четыре карьерных самосвала БЕЛАЗ-75306.',
    news3_title: 'День шахтёра — 2024',
    news3_date: '25 августа 2024',
    news3_text: 'Более 300 работников предприятия отмечены наградами в профессиональный праздник.',
    news_more: 'Все новости',
    eco_title: 'Экология и ответственность',
    eco_text: 'Компания ежегодно инвестирует в природоохранные мероприятия, рекультивацию земель и очистку водоёмов. Мониторинг воздуха и воды ведётся круглосуточно.',
    eco_link: 'Программы экологии',
    footer_copy: '© 2025 Калтанский угольный разрез — Филиал АО «УК «Кузбассразрезуголь»»',
    footer_addr: 'ул. Шахтёров, 1, г. Осинники, Кемеровская обл., 652811',
    footer_phone: '+7 (38471) 4-11-01',
    footer_email: 'info@kaltansky.kru.ru',

    // About page
    ab_hist_title: 'История предприятия',
    ab_hist1: '1964 — начало открытой добычи угля на Калтанском месторождении.',
    ab_hist2: '1975 — достижение проектной мощности 4 млн тонн/год.',
    ab_hist3: '1992 — преобразование в самостоятельное предприятие.',
    ab_hist4: '2003 — вхождение в состав АО «УК «Кузбассразрезуголь»».',
    ab_hist5: '2018 — введена в эксплуатацию современная углепогрузочная станция.',
    ab_hist6: '2024 — рекордная добыча свыше 6,5 млн тонн.',
    ab_mgmt_title: 'Руководство',
    ab_dir: 'Директор',
    ab_dir_name: 'Иванов Сергей Николаевич',
    ab_tech: 'Главный инженер',
    ab_tech_name: 'Петров Алексей Владимирович',
    ab_eco_role: 'Начальник экологической службы',
    ab_eco_name: 'Кузнецова Марина Александровна',
    ab_awards_title: 'Достижения и награды',
    ab_aw1: 'Лауреат премии «Лучшее предприятие угольной промышленности России» (2022)',
    ab_aw2: 'Сертификат ISO 14001:2015 — Система экологического менеджмента',
    ab_aw3: 'Сертификат ISO 45001:2018 — Охрана труда и безопасность',
    ab_aw4: 'Диплом «100 лучших товаров России» за уголь марки ДГ',

    // Production page
    pr_title: 'Производство',
    pr_method_title: 'Метод добычи',
    pr_method_text: 'Открытый способ разработки угольных пластов с применением буровзрывных работ и мощной горнотранспортной техники. Глубина карьера — до 310 м. Объём вскрышных работ — 46 млн м³/год.',
    pr_coal_title: 'Марки угля',
    pr_d: 'Марка Д (длиннопламенный) — теплота сгорания 5200–5800 ккал/кг',
    pr_dg: 'Марка ДГ (длиннопламенный газовый) — теплота сгорания 5500–6000 ккал/кг',
    pr_equip_title: 'Техника и оборудование',
    pr_eq1: 'Экскаваторы ЭКГ-10, ЭКГ-15, ЭКГ-20 — 12 единиц',
    pr_eq2: 'Карьерные самосвалы БЕЛАЗ грузоподъёмностью 130–220 т — 38 единиц',
    pr_eq3: 'Буровые станки SB-180, DML — 8 единиц',
    pr_eq4: 'Бульдозеры CAT D11T, Komatsu D375A — 14 единиц',
    pr_vol_title: 'Объёмы производства',

    // Ecology page
    ec_title: 'Экология и безопасность',
    ec_prog_title: 'Экологические программы',
    ec_air_title: 'Охрана атмосферного воздуха',
    ec_air_text: 'Непрерывный мониторинг 12 стационарных постов. Ежегодные затраты на пылеподавление — 180 млн руб. Орошение дорог и забоев, применение пылеподавляющих реагентов.',
    ec_water_title: 'Охрана водных ресурсов',
    ec_water_text: 'Четыре очистных сооружения карьерных вод. Объём очищаемых вод — 4,5 млн м³/год. Нулевой сброс загрязнённых стоков в р. Кондома.',
    ec_land_title: 'Рекультивация земель',
    ec_land_text: 'С 1990 года рекультивировано 1 240 га. Ежегодно восстанавливается не менее 80 га. Высадка 50 000 деревьев и кустарников в год.',
    ec_invest_title: 'Инвестиции в экологию (2024)',
    ec_safety_title: 'Промышленная безопасность',
    ec_safe1: 'Система КАСУП — контроль и управление производственными процессами в реальном времени',
    ec_safe2: 'Обязательное обучение персонала — 40 часов/год по охране труда',
    ec_safe3: 'Независимый аудит безопасности — 2 раза в год',

    // News page
    nw_title: 'Новости',
    nw_all: 'Все новости',
    nw_prod_cat: 'Производство',
    nw_eco_cat: 'Экология',
    nw_soc_cat: 'Социальная ответственность',

    // Contacts page
    ct_title: 'Контакты',
    ct_addr_title: 'Адрес',
    ct_phone_title: 'Телефон',
    ct_email_title: 'E-mail',
    ct_hours_title: 'Режим работы',
    ct_hours: 'Пн–Пт: 8:00–17:00, перерыв 12:00–13:00',
    ct_form_title: 'Обратная связь',
    ct_name: 'Ваше имя',
    ct_email: 'E-mail',
    ct_message: 'Сообщение',
    ct_send: 'Отправить',
    ct_sent: 'Сообщение отправлено!',

    // Career page
    cr_title: 'Карьера',
    cr_intro: 'Мы ищем профессионалов, готовых работать в одной из крупнейших угледобывающих компаний Кузбасса. Стабильность, достойная зарплата и возможности для роста.',
    cr_vacancies_title: 'Открытые вакансии',
    cr_benefits_title: 'Социальные льготы',
    cr_b1: 'Официальное трудоустройство по ТК РФ',
    cr_b2: 'Конкурентная заработная плата + квартальные премии',
    cr_b3: 'Добровольное медицинское страхование (ДМС)',
    cr_b4: 'Корпоративный транспорт к месту работы',
    cr_b5: 'Льготные путёвки в санатории Кузбасса',
    cr_b6: 'Компенсация стоимости обучения и повышения квалификации',
    cr_apply_title: 'Подать заявку',
    cr_pos: 'Желаемая должность',
    cr_cv: 'Прикрепить резюме (PDF)',
    cr_apply_btn: 'Отправить резюме',
  },

  en: {
    nav: { home:'Home', about:'About', production:'Production', ecology:'Ecology', news:'News', contacts:'Contacts', career:'Career' },
    hero_title: 'Kaltansky Coal Mine',
    hero_sub: 'Branch of JSC "Coal Company Kuzbasskrezugol"',
    hero_btn: 'Learn More',
    stats_years: 'years in operation', stats_vol: 'M tons/year', stats_emp: 'employees', stats_area: 'ha mining area',
    about_title: 'About the Company',
    about_p1: 'Kaltansky Coal Mine is one of the largest open-pit coal mining enterprises in the Kuzbass region, located in Osinniki, Kemerovo Oblast. The mine has been producing grades D and DG steam coal since 1964.',
    about_p2: 'Part of JSC "Kuzbasskrezugol" — one of Russia\'s leading coal producers with annual output exceeding 43 million tonnes.',
    about_link: 'Read More',
    news_title: 'Latest News',
    news1_title: 'Record Output in 2024',
    news1_date: 'March 15, 2025',
    news1_text: 'Kaltansky Coal Mine set a new production record, extracting over 6.5 million tonnes of coal in 2024.',
    news2_title: 'New Mining Equipment',
    news2_date: 'February 28, 2025',
    news2_text: 'Two new EKG-20 excavators and four BELAZ-75306 dump trucks have been commissioned.',
    news3_title: 'Miners\' Day 2024',
    news3_date: 'August 25, 2024',
    news3_text: 'Over 300 employees were awarded on the professional holiday.',
    news_more: 'All News',
    eco_title: 'Ecology & Responsibility',
    eco_text: 'The company invests annually in environmental protection, land reclamation, and water treatment. Air and water monitoring operates 24/7.',
    eco_link: 'Environmental Programs',
    footer_copy: '© 2025 Kaltansky Coal Mine — Branch of JSC "UC Kuzbasskrezugol"',
    footer_addr: '1 Shakhterov St., Osinniki, Kemerovo Oblast, 652811',
    footer_phone: '+7 (38471) 4-11-01',
    footer_email: 'info@kaltansky.kru.ru',

    ab_hist_title: 'Company History',
    ab_hist1: '1964 — Open-pit coal mining begins at the Kaltansky deposit.',
    ab_hist2: '1975 — Design capacity of 4 million tonnes/year reached.',
    ab_hist3: '1992 — Reorganised as an independent enterprise.',
    ab_hist4: '2003 — Integrated into JSC "UC Kuzbasskrezugol".',
    ab_hist5: '2018 — Modern coal loading station commissioned.',
    ab_hist6: '2024 — Record output exceeding 6.5 million tonnes.',
    ab_mgmt_title: 'Management',
    ab_dir: 'Director',
    ab_dir_name: 'Sergey N. Ivanov',
    ab_tech: 'Chief Engineer',
    ab_tech_name: 'Alexey V. Petrov',
    ab_eco_role: 'Head of Environmental Services',
    ab_eco_name: 'Marina A. Kuznetsova',
    ab_awards_title: 'Awards & Achievements',
    ab_aw1: 'Best Russian Coal Industry Enterprise Award (2022)',
    ab_aw2: 'ISO 14001:2015 — Environmental Management System',
    ab_aw3: 'ISO 45001:2018 — Occupational Health and Safety',
    ab_aw4: 'Diploma "100 Best Products of Russia" for DG grade coal',

    pr_title: 'Production',
    pr_method_title: 'Mining Method',
    pr_method_text: 'Open-pit mining with drill-and-blast operations and heavy earth-moving machinery. Pit depth up to 310 m. Overburden removal: 46 million m³/year.',
    pr_coal_title: 'Coal Grades',
    pr_d: 'Grade D (long-flame) — calorific value 5,200–5,800 kcal/kg',
    pr_dg: 'Grade DG (long-flame gas) — calorific value 5,500–6,000 kcal/kg',
    pr_equip_title: 'Equipment Fleet',
    pr_eq1: 'EKG-10, EKG-15, EKG-20 excavators — 12 units',
    pr_eq2: 'BELAZ dump trucks 130–220 t capacity — 38 units',
    pr_eq3: 'Drilling rigs SB-180, DML — 8 units',
    pr_eq4: 'Bulldozers CAT D11T, Komatsu D375A — 14 units',
    pr_vol_title: 'Production Volumes',

    ec_title: 'Ecology & Safety',
    ec_prog_title: 'Environmental Programs',
    ec_air_title: 'Air Quality Protection',
    ec_air_text: 'Continuous monitoring at 12 fixed stations. Annual dust suppression investment: RUB 180 million. Road and face irrigation, dust suppressant application.',
    ec_water_title: 'Water Resources Protection',
    ec_water_text: 'Four mine water treatment facilities. Treated water volume: 4.5 million m³/year. Zero discharge of polluted water into the Kondoma River.',
    ec_land_title: 'Land Reclamation',
    ec_land_text: 'Since 1990, 1,240 ha reclaimed. At least 80 ha restored annually. 50,000 trees and shrubs planted per year.',
    ec_invest_title: 'Environmental Investment (2024)',
    ec_safety_title: 'Industrial Safety',
    ec_safe1: 'KASUP system — real-time production process monitoring and control',
    ec_safe2: 'Mandatory staff training — 40 hours/year on occupational safety',
    ec_safe3: 'Independent safety audit — twice a year',

    nw_title: 'News',
    nw_all: 'All News',
    nw_prod_cat: 'Production',
    nw_eco_cat: 'Ecology',
    nw_soc_cat: 'Social Responsibility',

    ct_title: 'Contacts',
    ct_addr_title: 'Address',
    ct_phone_title: 'Phone',
    ct_email_title: 'Email',
    ct_hours_title: 'Working Hours',
    ct_hours: 'Mon–Fri: 8:00–17:00, lunch 12:00–13:00',
    ct_form_title: 'Contact Form',
    ct_name: 'Your Name',
    ct_email: 'Email',
    ct_message: 'Message',
    ct_send: 'Send',
    ct_sent: 'Message sent!',

    cr_title: 'Career',
    cr_intro: 'We are looking for professionals ready to work at one of the largest coal mining companies in the Kuzbass. Stability, competitive salaries, and growth opportunities.',
    cr_vacancies_title: 'Open Positions',
    cr_benefits_title: 'Employee Benefits',
    cr_b1: 'Official employment under Russian Labour Code',
    cr_b2: 'Competitive salary + quarterly bonuses',
    cr_b3: 'Voluntary medical insurance (VHI)',
    cr_b4: 'Corporate transport to the workplace',
    cr_b5: 'Subsidised vouchers to Kuzbass health resorts',
    cr_b6: 'Reimbursement for further education and training',
    cr_apply_title: 'Apply Now',
    cr_pos: 'Desired Position',
    cr_cv: 'Attach CV (PDF)',
    cr_apply_btn: 'Submit Application',
  },

  zh: {
    nav: { home:'首页', about:'关于我们', production:'生产', ecology:'生态环保', news:'新闻', contacts:'联系我们', career:'职业发展' },
    hero_title: '卡尔坦煤矿',
    hero_sub: '俄罗斯"库兹巴斯开采煤炭"股份公司分支机构',
    hero_btn: '了解更多',
    stats_years: '年运营历史', stats_vol: '百万吨/年产量', stats_emp: '名员工', stats_area: '公顷矿区',
    about_title: '关于公司',
    about_p1: '卡尔坦煤矿是库兹巴斯最大的露天煤矿企业之一，位于克麦罗沃州奥西尼基市。自1964年起开采D级和DG级动力煤。',
    about_p2: '隶属于"库兹巴斯开采煤炭"股份公司，该公司是俄罗斯领先的煤炭生产商之一，年产量超过4300万吨。',
    about_link: '阅读更多',
    news_title: '最新新闻',
    news1_title: '2024年创纪录产量',
    news1_date: '2025年3月15日',
    news1_text: '卡尔坦煤矿创下新生产纪录，2024年煤炭产量超过650万吨。',
    news2_title: '新型采矿设备',
    news2_date: '2025年2月28日',
    news2_text: '两台新型EKG-20挖掘机和四辆BELAZ-75306自卸卡车已投入使用。',
    news3_title: '2024矿工节',
    news3_date: '2024年8月25日',
    news3_text: '节日期间，超过300名员工获得荣誉表彰。',
    news_more: '所有新闻',
    eco_title: '生态责任',
    eco_text: '公司每年投资环境保护、土地复垦和水处理项目。全天候进行空气和水质监测。',
    eco_link: '环保项目',
    footer_copy: '© 2025 卡尔坦煤矿 — "库兹巴斯开采煤炭"股份公司分支机构',
    footer_addr: '奥西尼基市矿工街1号，克麦罗沃州，652811',
    footer_phone: '+7 (38471) 4-11-01',
    footer_email: 'info@kaltansky.kru.ru',

    ab_hist_title: '公司历史',
    ab_hist1: '1964年 — 卡尔坦矿床开始露天采煤。',
    ab_hist2: '1975年 — 达到年产400万吨的设计产能。',
    ab_hist3: '1992年 — 改组为独立企业。',
    ab_hist4: '2003年 — 并入"库兹巴斯开采煤炭"股份公司。',
    ab_hist5: '2018年 — 现代化煤炭装载站投入使用。',
    ab_hist6: '2024年 — 创纪录产量超过650万吨。',
    ab_mgmt_title: '管理团队',
    ab_dir: '总经理',
    ab_dir_name: '谢尔盖·尼古拉耶维奇·伊万诺夫',
    ab_tech: '总工程师',
    ab_tech_name: '阿列克谢·弗拉基米罗维奇·彼得罗夫',
    ab_eco_role: '环保服务主管',
    ab_eco_name: '玛丽娜·亚历山德罗芙娜·库兹涅佐娃',
    ab_awards_title: '荣誉与成就',
    ab_aw1: '"俄罗斯最佳煤炭工业企业"奖（2022年）',
    ab_aw2: 'ISO 14001:2015 — 环境管理体系认证',
    ab_aw3: 'ISO 45001:2018 — 职业健康与安全认证',
    ab_aw4: '"俄罗斯百佳产品"DG级煤炭荣誉证书',

    pr_title: '生产',
    pr_method_title: '采矿方法',
    pr_method_text: '露天开采配合钻爆作业和重型采矿设备。矿坑深度达310米。剥离量：每年4600万立方米。',
    pr_coal_title: '煤炭等级',
    pr_d: 'D级（长焰煤）— 热值5200–5800千卡/千克',
    pr_dg: 'DG级（长焰气煤）— 热值5500–6000千卡/千克',
    pr_equip_title: '设备机群',
    pr_eq1: 'EKG-10、EKG-15、EKG-20挖掘机 — 12台',
    pr_eq2: 'BELAZ自卸卡车130–220吨级 — 38台',
    pr_eq3: 'SB-180、DML钻机 — 8台',
    pr_eq4: 'CAT D11T、小松D375A推土机 — 14台',
    pr_vol_title: '年产量统计',

    ec_title: '生态与安全',
    ec_prog_title: '环保项目',
    ec_air_title: '大气保护',
    ec_air_text: '12个固定监测站持续监测。年度扬尘治理投资：1.8亿卢布。道路和工作面洒水，使用抑尘剂。',
    ec_water_title: '水资源保护',
    ec_water_text: '四处矿井水处理设施。年处理水量：450万立方米。零排放污水入孔多马河。',
    ec_land_title: '土地复垦',
    ec_land_text: '自1990年已复垦1240公顷。每年恢复不少于80公顷。每年种植5万棵树木和灌木。',
    ec_invest_title: '2024年环保投资',
    ec_safety_title: '工业安全',
    ec_safe1: 'KASUP系统 — 生产流程实时监控与管理',
    ec_safe2: '员工强制培训 — 每年40小时安全培训',
    ec_safe3: '独立安全审计 — 每年两次',

    nw_title: '新闻',
    nw_all: '所有新闻',
    nw_prod_cat: '生产',
    nw_eco_cat: '生态',
    nw_soc_cat: '社会责任',

    ct_title: '联系我们',
    ct_addr_title: '地址',
    ct_phone_title: '电话',
    ct_email_title: '邮箱',
    ct_hours_title: '工作时间',
    ct_hours: '周一至周五：8:00–17:00，午休12:00–13:00',
    ct_form_title: '在线留言',
    ct_name: '您的姓名',
    ct_email: '电子邮箱',
    ct_message: '留言内容',
    ct_send: '发送',
    ct_sent: '消息已发送！',

    cr_title: '职业发展',
    cr_intro: '我们正在招募愿意在库兹巴斯最大煤矿企业之一工作的专业人才。稳定、有竞争力的薪资和发展机会。',
    cr_vacancies_title: '招聘职位',
    cr_benefits_title: '员工福利',
    cr_b1: '依据俄罗斯劳动法典正式雇用',
    cr_b2: '有竞争力的工资 + 季度奖金',
    cr_b3: '自愿医疗保险（VHI）',
    cr_b4: '上班专车接送',
    cr_b5: '库兹巴斯疗养院补贴疗养券',
    cr_b6: '进修和培训费用报销',
    cr_apply_title: '提交申请',
    cr_pos: '期望职位',
    cr_cv: '附上简历（PDF格式）',
    cr_apply_btn: '提交申请',
  }
};

let currentLang = 'ru';

function setLang(lang) {
  currentLang = lang;
  const t = translations[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const keys = key.split('.');
    let val = t;
    keys.forEach(k => val = val && val[k]);
    if (val !== undefined) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') el.placeholder = val;
      else el.textContent = val;
    }
  });
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
  localStorage.setItem('kru_lang', lang);
}

function initLang() {
  const saved = localStorage.getItem('kru_lang') || 'ru';
  setLang(saved);
}

function submitForm(e) {
  e.preventDefault();
  const t = translations[currentLang];
  const btn = e.target.querySelector('button[type=submit]');
  btn.textContent = t.ct_sent || t.cr_apply_btn;
  btn.disabled = true;
  setTimeout(() => { btn.textContent = t.ct_send || t.cr_apply_btn; btn.disabled = false; e.target.reset(); }, 3000);
}

document.addEventListener('DOMContentLoaded', () => {
  initLang();
  document.querySelectorAll('.lang-btn').forEach(b => {
    b.addEventListener('click', () => setLang(b.dataset.lang));
  });
  document.querySelectorAll('form').forEach(f => f.addEventListener('submit', submitForm));

  // Mobile menu
  const burger = document.getElementById('burger');
  const nav = document.getElementById('main-nav');
  if (burger && nav) {
    burger.addEventListener('click', () => nav.classList.toggle('open'));
  }
});
