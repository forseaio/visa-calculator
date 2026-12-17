// Global Countries & Official Government Visa/Immigration Portals
const RAW_COUNTRIES = [
  // Europe
  { code: "AL", name: "Albania", flag: "🇦🇱", region: "Europe", agency: "Ministry for Europe and Foreign Affairs", url: "https://punetejashtme.gov.al" },
  { code: "AD", name: "Andorra", flag: "🇦🇩", region: "Europe", agency: "Ministry of Foreign Affairs", url: "https://www.exteriors.ad" },
  { code: "AT", name: "Austria", flag: "🇦🇹", region: "Europe", agency: "Federal Ministry of the Interior", url: "https://migration.gv.at" },
  { code: "BY", name: "Belarus", flag: "🇧🇾", region: "Europe", agency: "Ministry of Foreign Affairs", url: "https://mfa.gov.by" },
  { code: "BE", name: "Belgium", flag: "🇧🇪", region: "Europe", agency: "Immigration Office (SPF Intérieur)", url: "https://dofi.ibz.be" },
  { code: "BA", name: "Bosnia and Herzegovina", flag: "🇧🇦", region: "Europe", agency: "Ministry of Foreign Affairs", url: "https://www.mvp.gov.ba" },
  { code: "BG", name: "Bulgaria", flag: "🇧🇬", region: "Europe", agency: "Ministry of Interior - Migration Directorate", url: "https://www.mvr.bg" },
  { code: "HR", name: "Croatia", flag: "🇭🇷", region: "Europe", agency: "Ministry of the Interior", url: "https://mup.gov.hr" },
  { code: "CY", name: "Cyprus", flag: "🇨🇾", region: "Europe", agency: "Civil Registry and Migration Department", url: "https://www.moi.gov.cy/crmd" },
  { code: "CZ", name: "Czech Republic", flag: "🇨🇿", region: "Europe", agency: "Ministry of the Interior", url: "https://www.mvcr.cz/mvcren" },
  { code: "DK", name: "Denmark", flag: "🇩🇰", region: "Europe", agency: "Danish Immigration Service", url: "https://www.nyidanmark.dk" },
  { code: "EE", name: "Estonia", flag: "🇪🇪", region: "Europe", agency: "Police and Border Guard Board", url: "https://www.politsei.ee" },
  { code: "FI", name: "Finland", flag: "🇫🇮", region: "Europe", agency: "Finnish Immigration Service (Migri)", url: "https://migri.fi" },
  { code: "FR", name: "France", flag: "🇫🇷", region: "Europe", agency: "Ministry of the Interior / France-Visas", url: "https://france-visas.gouv.fr" },
  { code: "DE", name: "Germany", flag: "🇩🇪", region: "Europe", agency: "Federal Office for Migration and Refugees (BAMF)", url: "https://www.bamf.de" },
  { code: "GR", name: "Greece", flag: "🇬🇷", region: "Europe", agency: "Ministry of Migration and Asylum", url: "https://migration.gov.gr" },
  { code: "HU", name: "Hungary", flag: "🇭🇺", region: "Europe", agency: "National Directorate-General for Aliens Policing", url: "http://www.bmbah.hu" },
  { code: "IS", name: "Iceland", flag: "🇮🇸", region: "Europe", agency: "Directorate of Immigration", url: "https://island.is/en/o/directorate-of-immigration" },
  { code: "IE", name: "Ireland", flag: "🇮🇪", region: "Europe", agency: "Irish Immigration Service Delivery (ISD)", url: "https://www.irishimmigration.ie" },
  { code: "IT", name: "Italy", flag: "🇮🇹", region: "Europe", agency: "Ministry of Interior", url: "https://www.interno.gov.it" },
  { code: "XK", name: "Kosovo", flag: "🇽🇰", region: "Europe", agency: "Ministry of Foreign Affairs and Diaspora", url: "https://ambasadat.net" },
  { code: "LV", name: "Latvia", flag: "🇱🇻", region: "Europe", agency: "Office of Citizenship and Migration Affairs", url: "https://www.pmlp.gov.lv" },
  { code: "LI", name: "Liechtenstein", flag: "🇱🇮", region: "Europe", agency: "Migration and Passport Office", url: "https://www.llv.li" },
  { code: "LT", name: "Lithuania", flag: "🇱🇹", region: "Europe", agency: "Migration Department (MIGRIS)", url: "https://www.migracija.lt" },
  { code: "LU", name: "Luxembourg", flag: "🇱🇺", region: "Europe", agency: "Ministry of Foreign and European Affairs", url: "https://guichet.lu" },
  { code: "MT", name: "Malta", flag: "🇲🇹", region: "Europe", agency: "Identita Malta", url: "https://identita.gov.mt" },
  { code: "MD", name: "Moldova", flag: "🇲🇩", region: "Europe", agency: "General Inspectorate for Migration", url: "https://igm.gov.md" },
  { code: "MC", name: "Monaco", flag: "🇲🇨", region: "Europe", agency: "Department of the Interior", url: "https://www.gouv.mc" },
  { code: "ME", name: "Montenegro", flag: "🇲🇪", region: "Europe", agency: "Ministry of Foreign Affairs", url: "https://www.gov.me/en/mvp" },
  { code: "NL", name: "Netherlands", flag: "🇳🇱", region: "Europe", agency: "Immigration and Naturalisation Service (IND)", url: "https://ind.nl" },
  { code: "MK", name: "North Macedonia", flag: "🇲🇰", region: "Europe", agency: "Ministry of Foreign Affairs", url: "https://mfa.gov.mk" },
  { code: "NO", name: "Norway", flag: "🇳🇴", region: "Europe", agency: "Norwegian Directorate of Immigration (UDI)", url: "https://www.udi.no" },
  { code: "PL", name: "Poland", flag: "🇵🇱", region: "Europe", agency: "Office for Foreigners", url: "https://udsc.gov.pl" },
  { code: "PT", name: "Portugal", flag: "🇵🇹", region: "Europe", agency: "Agency for Integration, Migration and Asylum (AIMA)", url: "https://aima.gov.pt" },
  { code: "RO", name: "Romania", flag: "🇷🇴", region: "Europe", agency: "General Inspectorate for Immigration", url: "https://igi.mai.gov.ro" },
  { code: "RU", name: "Russia", flag: "🇷🇺", region: "Europe", agency: "Consular Department of the Ministry of Foreign Affairs", url: "https://kdmid.ru" },
  { code: "SM", name: "San Marino", flag: "🇸🇲", region: "Europe", agency: "Ministry of Foreign Affairs", url: "https://www.esteri.sm" },
  { code: "RS", name: "Serbia", flag: "🇷🇸", region: "Europe", agency: "Portal for Foreigners", url: "https://welcometoserbia.gov.rs" },
  { code: "SK", name: "Slovakia", flag: "🇸🇰", region: "Europe", agency: "Bureau of Border and Foreign Police", url: "https://www.minv.sk" },
  { code: "SI", name: "Slovenia", flag: "🇸🇮", region: "Europe", agency: "Ministry of the Interior", url: "https://www.gov.si" },
  { code: "ES", name: "Spain", flag: "🇪🇸", region: "Europe", agency: "Ministry of Inclusion, Social Security and Migration", url: "https://www.inclusion.gob.es" },
  { code: "SE", name: "Sweden", flag: "🇸🇪", region: "Europe", agency: "Swedish Migration Agency (Migrationsverket)", url: "https://www.migrationsverket.se" },
  { code: "CH", name: "Switzerland", flag: "🇨🇭", region: "Europe", agency: "State Secretariat for Migration (SEM)", url: "https://www.sem.admin.ch" },
  { code: "UA", name: "Ukraine", flag: "🇺🇦", region: "Europe", agency: "State Migration Service of Ukraine", url: "https://dmsu.gov.ua" },
  { code: "GB", name: "United Kingdom", flag: "🇬🇧", region: "Europe", agency: "UK Visas and Immigration (GOV.UK)", url: "https://www.gov.uk/check-uk-visa" },
  { code: "VA", name: "Vatican City", flag: "🇻🇦", region: "Europe", agency: "Governorate of Vatican City State", url: "https://www.vaticanstate.va" },

  // Americas
  { code: "AG", name: "Antigua and Barbuda", flag: "🇦🇬", region: "Americas", agency: "Ministry of Foreign Affairs, Immigration and Trade", url: "https://foreignaffairs.gov.ag/" },
  { code: "AR", name: "Argentina", flag: "🇦🇷", region: "Americas", agency: "Dirección Nacional de Migraciones (DNM)", url: "https://www.argentina.gob.ar/interior/migraciones" },
  { code: "BS", name: "Bahamas", flag: "🇧🇸", region: "Americas", agency: "Department of Immigration", url: "https://www.bahamas.gov.bs/immigration" },
  { code: "BB", name: "Barbados", flag: "🇧🇧", region: "Americas", agency: "Barbados Immigration Department", url: "https://immigration.gov.bb/" },
  { code: "BZ", name: "Belize", flag: "🇧🇿", region: "Americas", agency: "Department of Immigration and Nationality Services", url: "https://www.immigration.gov.bz/" },
  { code: "BO", name: "Bolivia", flag: "🇧🇴", region: "Americas", agency: "Dirección General de Migración (DIGEMIG)", url: "https://www.migracion.gob.bo/" },
  { code: "BR", name: "Brazil", flag: "🇧🇷", region: "Americas", agency: "Polícia Federal (Imigração)", url: "https://www.gov.br/pf/pt-br/assuntos/imigracao" },
  { code: "CA", name: "Canada", flag: "🇨🇦", region: "Americas", agency: "Immigration, Refugees and Citizenship Canada (IRCC)", url: "https://www.canada.ca/en/immigration-refugees-citizenship.html" },
  { code: "CL", name: "Chile", flag: "🇨🇱", region: "Americas", agency: "Servicio Nacional de Migraciones (SERMIG)", url: "https://serviciomigraciones.cl/" },
  { code: "CO", name: "Colombia", flag: "🇨🇴", region: "Americas", agency: "Migración Colombia", url: "https://www.migracioncolombia.gov.co/" },
  { code: "CR", name: "Costa Rica", flag: "🇨🇷", region: "Americas", agency: "Dirección General de Migración y Extranjería", url: "https://www.migracion.go.cr/" },
  { code: "CU", name: "Cuba", flag: "🇨🇺", region: "Americas", agency: "Dirección de Identificación, Inmigración y Extranjería", url: "https://www.minint.gob.cu/" },
  { code: "DM", name: "Dominica", flag: "🇩🇲", region: "Americas", agency: "Ministry of National Security and Home Affairs", url: "https://dominica.gov.dm/" },
  { code: "DO", name: "Dominican Republic", flag: "🇩🇴", region: "Americas", agency: "Dirección General de Migración", url: "https://www.migracion.gob.do/" },
  { code: "EC", name: "Ecuador", flag: "🇪🇨", region: "Americas", agency: "Ministerio de Relaciones Exteriores y Movilidad Humana", url: "https://www.cancilleria.gob.ec/" },
  { code: "SV", name: "El Salvador", flag: "🇸🇻", region: "Americas", agency: "Dirección General de Migración y Extranjería", url: "https://www.migracion.gob.sv/" },
  { code: "GD", name: "Grenada", flag: "🇬🇩", region: "Americas", agency: "Immigration Department", url: "https://www.gov.gd/" },
  { code: "GT", name: "Guatemala", flag: "🇬🇹", region: "Americas", agency: "Instituto Guatemalteco de Migración", url: "https://igm.gob.gt/" },
  { code: "GY", name: "Guyana", flag: "🇬🇾", region: "Americas", agency: "Central Immigration and Passport Office", url: "https://homeaffairs.gov.gy/" },
  { code: "HT", name: "Haiti", flag: "🇭🇹", region: "Americas", agency: "Direction de l'Immigration et de l'Émigration", url: "https://www.mih.gouv.ht/" },
  { code: "HN", name: "Honduras", flag: "🇭🇳", region: "Americas", agency: "Instituto Nacional de Migración (INM)", url: "https://inm.gob.hn/" },
  { code: "JM", name: "Jamaica", flag: "🇯🇲", region: "Americas", agency: "Passport, Immigration and Citizenship Agency (PICA)", url: "https://www.pica.gov.jm/" },
  { code: "MX", name: "Mexico", flag: "🇲🇽", region: "Americas", agency: "Instituto Nacional de Migración (INM)", url: "https://www.gob.mx/inm" },
  { code: "NI", name: "Nicaragua", flag: "🇳🇮", region: "Americas", agency: "Dirección General de Migración y Extranjería", url: "https://www.migracion.gob.ni/" },
  { code: "PA", name: "Panama", flag: "🇵🇦", region: "Americas", agency: "Servicio Nacional de Migración", url: "https://www.migracion.gob.pa/" },
  { code: "PY", name: "Paraguay", flag: "🇵🇾", region: "Americas", agency: "Dirección General de Migraciones", url: "https://www.migraciones.gov.py/" },
  { code: "PE", name: "Peru", flag: "🇵🇪", region: "Americas", agency: "Superintendencia Nacional de Migraciones", url: "https://www.gob.pe/migraciones" },
  { code: "KN", name: "Saint Kitts and Nevis", flag: "🇰🇳", region: "Americas", agency: "Immigration Department", url: "https://www.foreign.gov.kn/" },
  { code: "LC", name: "Saint Lucia", flag: "🇱🇨", region: "Americas", agency: "Saint Lucia Immigration Department", url: "https://www.govt.lc/" },
  { code: "VC", name: "Saint Vincent and the Grenadines", flag: "🇻🇨", region: "Americas", agency: "Immigration Department", url: "https://www.gov.vc/" },
  { code: "SR", name: "Suriname", flag: "🇸🇷", region: "Americas", agency: "Vreemdelingenzaken", url: "https://suriname.gov.sr/" },
  { code: "TT", name: "Trinidad and Tobago", flag: "🇹🇹", region: "Americas", agency: "Immigration Division", url: "https://www.mns.gov.tt/" },
  { code: "US", name: "United States", flag: "🇺🇸", region: "Americas", agency: "U.S. Department of State", url: "https://travel.state.gov/content/travel/en/us-visas.html" },
  { code: "UY", name: "Uruguay", flag: "🇺🇾", region: "Americas", agency: "Dirección Nacional de Migración", url: "https://migracion.minterior.gub.uy/" },
  { code: "VE", name: "Venezuela", flag: "🇻🇪", region: "Americas", agency: "SAIME", url: "http://www.saime.gob.ve/" },

  // Asia-Pacific
  { code: "AF", name: "Afghanistan", flag: "🇦🇫", region: "Asia-Pacific", agency: "Ministry of Foreign Affairs", url: "https://mfa.gov.af/" },
  { code: "AM", name: "Armenia", flag: "🇦🇲", region: "Asia-Pacific", agency: "Ministry of Foreign Affairs", url: "https://mfa.am/" },
  { code: "AU", name: "Australia", flag: "🇦🇺", region: "Asia-Pacific", agency: "Department of Home Affairs", url: "https://immi.homeaffairs.gov.au/" },
  { code: "AZ", name: "Azerbaijan", flag: "🇦🇿", region: "Asia-Pacific", agency: "State Migration Service", url: "https://migration.gov.az/" },
  { code: "BD", name: "Bangladesh", flag: "🇧🇩", region: "Asia-Pacific", agency: "Security Services Division, Ministry of Home Affairs", url: "https://www.ssd.gov.bd/" },
  { code: "BT", name: "Bhutan", flag: "🇧🇹", region: "Asia-Pacific", agency: "Department of Immigration", url: "https://www.immigration.gov.bt/" },
  { code: "BN", name: "Brunei", flag: "🇧🇳", region: "Asia-Pacific", agency: "Immigration and National Registration Department", url: "https://www.immigration.gov.bn/" },
  { code: "KH", name: "Cambodia", flag: "🇰🇭", region: "Asia-Pacific", agency: "General Department of Immigration", url: "https://www.immigration.gov.kh/" },
  { code: "CN", name: "China", flag: "🇨🇳", region: "Asia-Pacific", agency: "National Immigration Administration (NIA)", url: "https://en.nia.gov.cn/" },
  { code: "FJ", name: "Fiji", flag: "🇫🇯", region: "Asia-Pacific", agency: "Department of Immigration", url: "https://www.immigration.gov.fj/" },
  { code: "GE", name: "Georgia", flag: "🇬🇪", region: "Asia-Pacific", agency: "Ministry of Foreign Affairs", url: "https://mfa.gov.ge/" },
  { code: "IN", name: "India", flag: "🇮🇳", region: "Asia-Pacific", agency: "Bureau of Immigration / Indian Visa Online", url: "https://indianvisaonline.gov.in/" },
  { code: "ID", name: "Indonesia", flag: "🇮🇩", region: "Asia-Pacific", agency: "Directorate General of Immigration", url: "https://www.imigrasi.go.id/" },
  { code: "IR", name: "Iran", flag: "🇮🇷", region: "Asia-Pacific", agency: "Ministry of Foreign Affairs", url: "https://en.mfa.ir/" },
  { code: "IQ", name: "Iraq", flag: "🇮🇶", region: "Asia-Pacific", agency: "Ministry of Interior", url: "https://www.moi.gov.iq/" },
  { code: "JP", name: "Japan", flag: "🇯🇵", region: "Asia-Pacific", agency: "Ministry of Foreign Affairs of Japan (MOFA)", url: "https://www.mofa.go.jp/j_info/visit/visa/index.html" },
  { code: "KZ", name: "Kazakhstan", flag: "🇰🇿", region: "Asia-Pacific", agency: "Ministry of Internal Affairs", url: "https://www.gov.kz/memleket/entities/mvd" },
  { code: "KI", name: "Kiribati", flag: "🇰🇮", region: "Asia-Pacific", agency: "Ministry of Foreign Affairs and Immigration", url: "https://www.mfa.gov.ki/" },
  { code: "KG", name: "Kyrgyzstan", flag: "🇰🇬", region: "Asia-Pacific", agency: "Ministry of Foreign Affairs", url: "https://mfa.gov.kg/" },
  { code: "LA", name: "Laos", flag: "🇱🇦", region: "Asia-Pacific", agency: "Consular Department, MFA", url: "https://www.consular.gov.la/" },
  { code: "MY", name: "Malaysia", flag: "🇲🇾", region: "Asia-Pacific", agency: "Immigration Department of Malaysia", url: "https://www.imi.gov.my/" },
  { code: "MV", name: "Maldives", flag: "🇲🇻", region: "Asia-Pacific", agency: "Maldives Immigration", url: "https://immigration.gov.mv/" },
  { code: "MH", name: "Marshall Islands", flag: "🇲🇭", region: "Asia-Pacific", agency: "Immigration Division", url: "https://ago.gov.mh/" },
  { code: "FM", name: "Micronesia", flag: "🇫🇲", region: "Asia-Pacific", agency: "Department of Justice", url: "https://doj.gov.fm/" },
  { code: "MN", name: "Mongolia", flag: "🇲🇳", region: "Asia-Pacific", agency: "Immigration Agency of Mongolia", url: "https://immigration.gov.mn/" },
  { code: "MM", name: "Myanmar", flag: "🇲🇲", region: "Asia-Pacific", agency: "Ministry of Immigration and Population", url: "https://www.mip.gov.mm/" },
  { code: "NR", name: "Nauru", flag: "🇳🇷", region: "Asia-Pacific", agency: "Department of Justice and Border Control", url: "https://naurugov.nr/" },
  { code: "NP", name: "Nepal", flag: "🇳🇵", region: "Asia-Pacific", agency: "Department of Immigration", url: "https://www.immigration.gov.np/" },
  { code: "NZ", name: "New Zealand", flag: "🇳🇿", region: "Asia-Pacific", agency: "Immigration New Zealand", url: "https://www.immigration.govt.nz/" },
  { code: "KP", name: "North Korea", flag: "🇰🇵", region: "Asia-Pacific", agency: "Ministry of Foreign Affairs", url: "https://mfa.gov.kp/" },
  { code: "PK", name: "Pakistan", flag: "🇵🇰", region: "Asia-Pacific", agency: "Directorate General of Immigration and Passports", url: "https://www.dgip.gov.pk/" },
  { code: "PW", name: "Palau", flag: "🇵🇼", region: "Asia-Pacific", agency: "Bureau of Customs and Border Protection", url: "https://www.palaugov.pw/" },
  { code: "PG", name: "Papua New Guinea", flag: "🇵🇬", region: "Asia-Pacific", agency: "Immigration and Citizenship Authority", url: "https://www.ica.gov.pg/" },
  { code: "PH", name: "Philippines", flag: "🇵🇭", region: "Asia-Pacific", agency: "Bureau of Immigration", url: "https://immigration.gov.ph/" },
  { code: "WS", name: "Samoa", flag: "🇼🇸", region: "Asia-Pacific", agency: "Samoa Immigration", url: "https://www.samoa.gov.ws/" },
  { code: "SG", name: "Singapore", flag: "🇸🇬", region: "Asia-Pacific", agency: "Immigration & Checkpoints Authority (ICA)", url: "https://www.ica.gov.sg/" },
  { code: "SB", name: "Solomon Islands", flag: "🇸🇧", region: "Asia-Pacific", agency: "Immigration Division", url: "https://www.commerce.gov.sb/" },
  { code: "KR", name: "South Korea", flag: "🇰🇷", region: "Asia-Pacific", agency: "Korea Immigration Service", url: "https://www.immigration.go.kr/" },
  { code: "LK", name: "Sri Lanka", flag: "🇱🇰", region: "Asia-Pacific", agency: "Department of Immigration and Emigration", url: "https://www.immigration.gov.lk/" },
  { code: "TW", name: "Taiwan", flag: "🇹🇼", region: "Asia-Pacific", agency: "National Immigration Agency", url: "https://www.immigration.gov.tw/" },
  { code: "TJ", name: "Tajikistan", flag: "🇹🇯", region: "Asia-Pacific", agency: "Ministry of Foreign Affairs", url: "https://mfa.tj/" },
  { code: "TH", name: "Thailand", flag: "🇹🇭", region: "Asia-Pacific", agency: "Immigration Bureau", url: "https://www.immigration.go.th/" },
  { code: "TL", name: "Timor-Leste", flag: "🇹🇱", region: "Asia-Pacific", agency: "Ministry of Foreign Affairs", url: "https://mne.gov.tl/" },
  { code: "TO", name: "Tonga", flag: "🇹🇴", region: "Asia-Pacific", agency: "Ministry of Foreign Affairs", url: "https://www.mfa.gov.to/" },
  { code: "TR", name: "Turkey", flag: "🇹🇷", region: "Asia-Pacific", agency: "Presidency of Migration Management", url: "https://www.goc.gov.tr/" },
  { code: "TM", name: "Turkmenistan", flag: "🇹🇲", region: "Asia-Pacific", agency: "State Migration Service", url: "https://migration.gov.tm/" },
  { code: "TV", name: "Tuvalu", flag: "🇹🇻", region: "Asia-Pacific", agency: "Department of Immigration", url: "https://www.gov.tv/" },
  { code: "UZ", name: "Uzbekistan", flag: "🇺🇿", region: "Asia-Pacific", agency: "Ministry of Foreign Affairs", url: "https://mfa.uz/" },
  { code: "VU", name: "Vanuatu", flag: "🇻🇺", region: "Asia-Pacific", agency: "Department of Immigration and Passport Services", url: "https://immigration.gov.vu/" },
  { code: "VN", name: "Vietnam", flag: "🇻🇳", region: "Asia-Pacific", agency: "Vietnam Immigration Department", url: "https://immigration.gov.vn/" },

  // Middle East & Africa
  { code: "AE", name: "United Arab Emirates", flag: "🇦🇪", region: "Middle East & Africa", agency: "Federal Authority for Identity & Citizenship (ICP)", url: "https://icp.gov.ae" },
  { code: "SA", name: "Saudi Arabia", flag: "🇸🇦", region: "Middle East & Africa", agency: "Ministry of Foreign Affairs", url: "https://visa.mofa.gov.sa" },
  { code: "IL", name: "Israel", flag: "🇮🇱", region: "Middle East & Africa", agency: "Population and Immigration Authority", url: "https://israel-entry.piba.gov.il" },
  { code: "JO", name: "Jordan", flag: "🇯🇴", region: "Middle East & Africa", agency: "Ministry of Interior", url: "https://moi.gov.jo" },
  { code: "OM", name: "Oman", flag: "🇴🇲", region: "Middle East & Africa", agency: "Royal Oman Police", url: "https://evisa.rop.gov.om" },
  { code: "QA", name: "Qatar", flag: "🇶🇦", region: "Middle East & Africa", agency: "Ministry of Interior", url: "https://moi.gov.qa" },
  { code: "BH", name: "Bahrain", flag: "🇧🇭", region: "Middle East & Africa", agency: "Nationality, Passports and Residence Affairs", url: "https://www.evisa.gov.bh" },
  { code: "KW", name: "Kuwait", flag: "🇰🇼", region: "Middle East & Africa", agency: "Ministry of Interior", url: "https://evisa.moi.gov.kw" },
  { code: "LB", name: "Lebanon", flag: "🇱🇧", region: "Middle East & Africa", agency: "General Directorate of General Security", url: "https://www.general-security.gov.lb/" },
  { code: "EG", name: "Egypt", flag: "🇪🇬", region: "Middle East & Africa", agency: "Ministry of Interior", url: "https://visa2egypt.gov.eg" },
  { code: "KE", name: "Kenya", flag: "🇰🇪", region: "Middle East & Africa", agency: "Directorate of Immigration Services", url: "https://etakenya.go.ke" },
  { code: "ZA", name: "South Africa", flag: "🇿🇦", region: "Middle East & Africa", agency: "Department of Home Affairs", url: "https://www.dha.gov.za" },
  { code: "MA", name: "Morocco", flag: "🇲🇦", region: "Middle East & Africa", agency: "Ministry of Foreign Affairs", url: "https://www.acces-maroc.ma" },
  { code: "NG", name: "Nigeria", flag: "🇳🇬", region: "Middle East & Africa", agency: "Nigeria Immigration Service", url: "https://immigration.gov.ng" },
  { code: "GH", name: "Ghana", flag: "🇬🇭", region: "Middle East & Africa", agency: "Ghana Immigration Service", url: "https://home.gis.gov.gh" },
  { code: "MU", name: "Mauritius", flag: "🇲🇺", region: "Middle East & Africa", agency: "Passport and Immigration Office", url: "https://pio.govmu.org" },
  { code: "RW", name: "Rwanda", flag: "🇷🇼", region: "Middle East & Africa", agency: "Directorate General of Immigration", url: "https://migration.gov.rw" },
  { code: "TZ", name: "Tanzania", flag: "🇹🇿", region: "Middle East & Africa", agency: "Immigration Department of Tanzania", url: "https://eservices.immigration.go.tz" }
];

const COUNTRIES = RAW_COUNTRIES.slice().sort((a, b) => a.name.localeCompare(b.name));

// Official Policy Blocs
const SCHENGEN = new Set(["AT","BE","BG","HR","CZ","DK","EE","FI","FR","DE","GR","HU","IS","IT","LV","LI","LT","LU","MT","NL","NO","PL","PT","RO","SK","SI","ES","SE","CH"]);
const US_VWP = new Set(["AD","AU","AT","BE","BN","CL","HR","CZ","DK","EE","FI","FR","DE","GR","HU","IS","IE","IL","IT","JP","LV","LI","LT","LU","MT","MC","NL","NZ","NO","PL","PT","QA","SM","SG","SK","SI","KR","ES","SE","CH","TW","GB"]);
const UK_ETA_ELIGIBLE = new Set(["US","CA","AU","NZ","JP","KR","SG","IL","AE","SA","QA","BH","KW","OM","BN", ...SCHENGEN]);
const CA_ETA_ELIGIBLE = new Set(["GB","AU","NZ","JP","KR","SG","IL","AE","TW","BR","MX", ...SCHENGEN]);
const GCC = new Set(["AE","SA","QA","BH","KW","OM"]);
const ASEAN = new Set(["BN","KH","ID","LA","MY","MM","PH","SG","TH","VN"]);
const MERCOSUR = new Set(["AR","BR","PY","UY","BO","CL","CO","EC","PE"]);
const SCHENGEN_VISA_FREE = new Set(["US","GB","CA","AU","NZ","JP","KR","SG","IL","AE","BR","AR","MX","CL","CO","PE","UY","CR","PA","MY","TW","UA","MD","GE","AL","BA","ME","MK","RS"]);

function resolveVisaRule(pCode, dCode) {
  if (pCode === dCode) {
    return { status: "domestic", label: "Citizen / Home Entry", maxDays: 365, fee: "$0", processing: "Immediate", validity: "Valid national passport", docs: ["Valid national passport"] };
  }

  // Schengen & EU Freedom of Movement
  if (SCHENGEN.has(dCode)) {
    if (SCHENGEN.has(pCode) || pCode === "IE" || pCode === "CY") {
      return { status: "domestic", label: "EU/Schengen Freedom of Movement", maxDays: 365, fee: "$0", processing: "Immediate at border", validity: "Valid passport or national ID", docs: ["Valid EU/EEA/Swiss passport or national ID card"] };
    }
    if (SCHENGEN_VISA_FREE.has(pCode)) {
      return { status: "visa_free", label: "Visa-Free (ETIAS upcoming)", maxDays: 90, fee: "$0 (ETIAS €7 when live)", processing: "Immediate at border", validity: "Passport valid 3+ months beyond departure", docs: ["Valid passport (<10 yrs old)", "Return/onward ticket", "Proof of accommodation & funds"] };
    }
    return { status: "visa_required", label: "Schengen Visa (Type C) Required", maxDays: 90, fee: "€90 EUR", processing: "15–45 days", validity: "Passport valid 3+ months beyond departure", docs: ["Schengen visa application", "Travel medical insurance (€30k+)", "Flight & hotel reservations", "Biometrics"] };
  }

  // United States
  if (dCode === "US") {
    if (pCode === "CA") return { status: "visa_free", label: "Visa-Free", maxDays: 180, fee: "$0", processing: "Immediate at border", validity: "Valid for duration of stay", docs: ["Valid Canadian passport"] };
    if (US_VWP.has(pCode)) return { status: "eta", label: "ESTA Required (Visa Waiver)", maxDays: 90, fee: "$21 USD", processing: "Up to 72 hours", validity: "Valid for 2 years / passport expiry", docs: ["Valid e-Passport", "Approved ESTA", "Return/onward ticket"] };
    return { status: "visa_required", label: "B1/B2 Visa Required", maxDays: 180, fee: "$185 USD", processing: "Varies by consulate", validity: "Passport valid 6+ months beyond stay", docs: ["DS-160 confirmation", "Consular interview", "Proof of funds & home ties"] };
  }

  // United Kingdom
  if (dCode === "GB") {
    if (pCode === "IE") return { status: "domestic", label: "Common Travel Area (Visa-Free)", maxDays: 365, fee: "$0", processing: "Immediate", validity: "Valid passport", docs: ["Irish passport"] };
    if (UK_ETA_ELIGIBLE.has(pCode)) return { status: "eta", label: "UK ETA Required", maxDays: 180, fee: "£10 GBP", processing: "Typically 3 working days", validity: "Valid for 2 years / passport expiry", docs: ["Valid passport", "Approved UK ETA"] };
    return { status: "visa_required", label: "Standard Visitor Visa Required", maxDays: 180, fee: "£115 GBP", processing: "~3 weeks", validity: "Valid for duration of stay", docs: ["Online application", "Biometrics appointment", "Financial & travel evidence"] };
  }

  // Canada
  if (dCode === "CA") {
    if (pCode === "US") return { status: "visa_free", label: "Visa-Free (eTA Exempt)", maxDays: 180, fee: "$0", processing: "Immediate at border", validity: "Valid for duration of stay", docs: ["Valid U.S. passport"] };
    if (CA_ETA_ELIGIBLE.has(pCode)) return { status: "eta", label: "Canada eTA Required (by air)", maxDays: 180, fee: "$7 CAD", processing: "Minutes (up to 72 hrs)", validity: "Valid for 5 years / passport expiry", docs: ["Valid passport", "Approved eTA (for air travel)"] };
    return { status: "visa_required", label: "Visitor Visa (TRV) Required", maxDays: 180, fee: "$100 CAD", processing: "Varies by country", validity: "Valid for duration of stay", docs: ["IRCC online application", "Biometrics", "Proof of funds"] };
  }

  // Australia
  if (dCode === "AU") {
    if (pCode === "NZ") return { status: "visa_free", label: "Special Category Visa (On Arrival)", maxDays: 365, fee: "$0 AUD", processing: "Immediate at border", validity: "Valid NZ passport", docs: ["Valid New Zealand passport"] };
    if (SCHENGEN.has(pCode) || pCode === "GB" || pCode === "IE") return { status: "eta", label: "eVisitor (Subclass 651)", maxDays: 90, fee: "$0 AUD", processing: "Usually <1 day", validity: "12 months / multiple entry", docs: ["Valid passport", "Approved eVisitor"] };
    if (["US","CA","JP","KR","SG","BN","MY","TW"].includes(pCode)) return { status: "eta", label: "Australia ETA (Subclass 601)", maxDays: 90, fee: "$20 AUD", processing: "Usually immediate via app", validity: "12 months / multiple entry", docs: ["Valid passport", "Australian ETA app approval"] };
    return { status: "evisa", label: "Visitor Visa (Subclass 600)", maxDays: 90, fee: "$195 AUD", processing: "2–4 weeks", validity: "Passport valid for stay", docs: ["ImmiAccount online application", "Financial & travel proof"] };
  }

  // Israel
  if (dCode === "IL") {
    if (SCHENGEN_VISA_FREE.has(pCode) || SCHENGEN.has(pCode)) {
      return { status: "eta", label: "ETA-IL Required", maxDays: 90, fee: "25 NIS (~$7 USD)", processing: "Up to 72 hours", validity: "Valid for 2 years / passport expiry", docs: ["Valid passport", "Approved ETA-IL"] };
    }
    return { status: "visa_required", label: "B/2 Visitor Visa Required", maxDays: 90, fee: "Varies", processing: "2–4 weeks", validity: "Passport valid 6+ months", docs: ["Embassy application", "Itinerary & proof of funds"] };
  }

  // GCC Freedom of Movement
  if (GCC.has(dCode) && GCC.has(pCode)) {
    return { status: "domestic", label: "GCC Freedom of Movement", maxDays: 365, fee: "$0", processing: "Immediate at border", validity: "National ID or Passport", docs: ["Valid GCC National ID or Passport"] };
  }

  // ASEAN intra-bloc
  if (ASEAN.has(dCode) && ASEAN.has(pCode)) {
    return { status: "visa_free", label: "ASEAN Visa-Free", maxDays: 30, fee: "$0", processing: "Immediate at border", validity: "Passport valid 6+ months", docs: ["Valid ASEAN passport", "Return/onward ticket"] };
  }

  // Mercosur / South America intra-bloc
  if (MERCOSUR.has(dCode) && MERCOSUR.has(pCode)) {
    return { status: "visa_free", label: "Mercosur / Regional Visa-Free", maxDays: 90, fee: "$0", processing: "Immediate at border", validity: "Valid passport or national ID", docs: ["Valid passport or Mercosur ID"] };
  }

  // General fallback using destination's official portal
  return {
    status: "check_official",
    label: "Verify on Official Portal",
    maxDays: 90,
    fee: "Check official site",
    processing: "Varies by nationality",
    validity: "Typically 6+ months passport validity",
    docs: ["Valid passport (6+ months)", "Return/onward ticket", "Check destination's official portal below"]
  };
}
