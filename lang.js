/* Enthusiasm Space: переклади та перемикач мови.
   Кожен рядок: українською|English|по-русски. Щоб додати переклад, допишіть рядок. */
(()=>{const ROWS=`
Контейнери|Containers|Контейнеры
Експедиції|Expeditions|Экспедиции
Кузня|Forge|Кузница
Колонії|Colonies|Колонии
Флот|Fleet|Флот
Наука (Технології)|Science (Tech)|Наука (Технологии)
Наука|Science|Наука
Інвентар|Inventory|Инвентарь
Преміум-магазин|Premium Shop|Премиум-магазин
Загальний чат|Global chat|Общий чат
Пошта|Mail|Почта
Вийти|Log out|Выйти
Адмін|Admin|Админ
Кредити|Credits|Кредиты
Нано-деталі|Nano parts|Нано-детали
Зоряні кристали|Star crystals|Звёздные кристаллы
Зоряні Кристали|Star Crystals|Звёздные Кристаллы
Кристалів|Crystals|Кристаллов
Сила Імперії|Empire power|Сила Империи
Місце в рейтингу|Rank|Место в рейтинге
Звичайний|Common|Обычный
Незвичайний|Uncommon|Необычный
Рідкісний|Rare|Редкий
Епічний|Epic|Эпический
Легендарний|Legendary|Легендарный
Міфічний|Mythic|Мифический
Реліктовий|Relic|Реликтовый
Покращений|Improved|Улучшенный
Енергетика|Energy|Энергетика
Видобуток|Mining|Добыча
Комерція|Commerce|Коммерция
Оборона|Defense|Оборона
Колонізація|Colonization|Колонизация
Верф|Shipyard|Верфь
Арсенал|Arsenal|Арсенал
Обладнання|Equipment|Оборудование
Будівлі|Buildings|Здания
Планети|Planets|Планеты
Кораблі|Ships|Корабли
Лідери|Leaders|Лидеры
Технології|Technologies|Технологии
Корабель|Ship|Корабль
Планета|Planet|Планета
Будівля|Building|Здание
Модуль|Module|Модуль
Технологія|Technology|Технология
Губернатор|Governor|Губернатор
Адмірал|Admiral|Адмирал
Безпечний пояс|Safe Belt|Безопасный пояс
Туманність|Nebula|Туманность
Аномалія|Anomaly|Аномалия
Увійти через Google|Sign in with Google|Войти через Google
Оберіть ваш унікальний Нікнейм|Choose your unique nickname|Выберите уникальный никнейм
Нікнейм гравця|Player nickname|Никнейм игрока
Почати гру|Start game|Начать игру
Космічна стратегія: розбудовуйте колонії, збирайте флот, вирушайте в експедиції та змагайтеся з реальними командирами.|Space strategy: build colonies, gather a fleet, launch expeditions and compete with real commanders.|Космическая стратегия: развивайте колонии, собирайте флот, отправляйтесь в экспедиции и соревнуйтесь с настоящими командирами.
Відкрити ×10|Open ×10|Открыть ×10
Відкрити|Open|Открыть
Безкоштовно|Free|Бесплатно
Відкрийте звичайну Колонізацію|Open common Colonization|Открывайте обычную Колонизацию
Залишок|Balance|Остаток
Забрати все|Take all|Забрать всё
Забрати|Take|Забрать
Продати все|Sell all|Продать всё
Продати|Sell|Продать
Прокачати|Upgrade|Улучшить
Зняти все|Remove all|Снять всё
Зняти|Remove|Снять
Закрити|Close|Закрыть
Видалити|Delete|Удалить
Надіслати|Send|Отправить
Назад до списку|Back to list|Назад к списку
Побудувати|Build|Построить
Авто-забудова|Auto-build|Автозастройка
Активувати|Activate|Активировать
Деактивувати|Deactivate|Деактивировать
Авто-спорядити|Auto-equip|Автоснаряжение
Переплавити все|Smelt all|Переплавить всё
Переплавити 3 шт.|Smelt 3|Переплавить 3 шт.
Відправити експедицію|Launch expedition|Отправить экспедицию
Відправити зонд|Send probe|Отправить зонд
Очистити|Clear|Очистить
Авто-підбір (Макс)|Auto-pick (Max)|Автоподбор (Макс)
Макс|Max|Макс
Активні планети|Active planets|Активные планеты
Неактивні планети|Inactive planets|Неактивные планеты
Губернатор планети|Planet governor|Губернатор планеты
Призначити губернатора|Assign governor|Назначить губернатора
Капітальні кораблі|Capital ships|Капитальные корабли
Капітальний|Capital|Капитальный
Масовий флот|Mass fleet|Массовый флот
Загальний огляд|Overview|Общий обзор
Сектор і тривалість|Sector and duration|Сектор и длительность
Ескадра|Squadron|Эскадра
сила|power|сила
Сила|Power|Сила
сили|power|силы
кораблів|ships|кораблей
Очікувана нагорода|Expected reward|Ожидаемая награда
Шанс успіху|Success chance|Шанс успеха
Успіх|Success|Успех
Порожній сектор|Empty sector|Пустой сектор
Засідка|Ambush|Засада
Катастрофа|Catastrophe|Катастрофа
Трофейний трюм|Trophy hold|Трофейный трюм
Контейнер уламків|Salvage crate|Контейнер обломков
Контейнери уламків|Salvage crates|Контейнеры обломков
хв|min|мин
год|h|ч
кр.|cr.|кр.
кр/с|cr/s|кр/с
шт.|pcs|шт.
Галактична пошта|Galactic mail|Галактическая почта
Усі|All|Все
Бої та Розвідка|Battles & Scouting|Бои и Разведка
Повідомлення|Messages|Сообщения
Написати гравцю|Write to player|Написать игроку
Написати лист|Write a letter|Написать письмо
Позначити все прочитаним|Mark all read|Отметить всё прочитанным
Очистити пошту|Clear mail|Очистить почту
Загальний галактичний чат|Global galactic chat|Общий галактический чат
Напишіть повідомлення…|Write a message…|Напишите сообщение…
Галактичний рейтинг|Galactic ranking|Галактический рейтинг
Загальний рейтинг (Сила)|Overall ranking (Power)|Общий рейтинг (Сила)
Зала Слави (PvP)|Hall of Fame (PvP)|Зал Славы (PvP)
Топ-10|Top 10|Топ-10
Сусіди|Neighbours|Соседи
Онлайн|Online|Онлайн
Офлайн|Offline|Офлайн
Захисний щит|Protective shield|Защитный щит
Почати рейд|Start raid|Начать рейд
Розвідка|Scouting|Разведка
Ударна ескадра проти|Strike squadron vs|Ударная эскадра против
Вибрати весь флот|Select whole fleet|Выбрать весь флот
Скинути|Reset|Сбросить
Вирушити в атаку|Attack|Отправиться в атаку
Відкликати флот|Recall fleet|Отозвать флот
УВАГА! Атакує|WARNING! Attacker:|ВНИМАНИЕ! Атакует
Склад флоту|Fleet composition|Состав флота
В Експедиції (Сейв)|To Expeditions (Save)|В Экспедиции (Сейв)
Атакуючий|Attacker|Атакующий
Захисник|Defender|Защитник
Планетарна оборона|Planetary defense|Планетарная оборона
Перемога|Victory|Победа
Поразка|Defeat|Поражение
Поповнення Зоряних Кристалів|Top up Star Crystals|Пополнение Звёздных Кристаллов
Курс|Rate|Курс
Сума, грн|Amount, UAH|Сумма, грн
грн|UAH|грн
Ви отримаєте|You will get|Вы получите
Ваш нікнейм|Your nickname|Ваш никнейм
Скопіювати нік|Copy nickname|Скопировать ник
Перейти до оплати|Go to payment|Перейти к оплате
Скопіюйте свій точний нікнейм.|Copy your exact nickname.|Скопируйте свой точный никнейм.
Натисніть кнопку нижче, перейдіть на сторінку донатів і вкажіть нікнейм у полі|Press the button below, open the donation page and enter your nickname in the field|Нажмите кнопку ниже, перейдите на страницу донатов и укажите никнейм в поле
«Ім’я»|“Name”|«Имя»
або в|or in the|или в
тексті повідомлення|message text|тексте сообщения
Адміністратор зарахує Зоряні Кристали на ваш рахунок одразу після підтвердження платежу.|The administrator credits the Star Crystals once the payment is confirmed.|Администратор зачислит Звёздные Кристаллы сразу после подтверждения платежа.
Адмін-панель: Нарахування Кристалів|Admin panel: grant Crystals|Админ-панель: начисление Кристаллов
Гравець|Player|Игрок
Сума в гривнях|Amount in UAH|Сумма в гривнах
Або кількість Кристалів|Or number of Crystals|Или количество Кристаллов
Нарахувати гравцю|Grant to player|Начислить игроку
Преміум-статус|Premium status|Премиум-статус
Скриня Предтеч|Precursor Chest|Сундук Предтеч
Скаут|Scout|Скаут
Легкий перехоплювач|Light Interceptor|Лёгкий перехватчик
Перехоплювач|Interceptor|Перехватчик
Штурмовий бот|Assault Boat|Штурмовой бот
Штурмовик|Gunship|Штурмовик
Багатоцільовий винищувач|Multirole Fighter|Многоцелевой истребитель
Бомбардувальник|Bomber|Бомбардировщик
Канонерка|Gunboat|Канонерка
Важкий бомбардувальник|Heavy Bomber|Тяжёлый бомбардировщик
Корвет|Corvette|Корвет
Фрегат|Frigate|Фрегат
Ракетний фрегат|Missile Frigate|Ракетный фрегат
Корабель РЕБ|EW Ship|Корабль РЭБ
Есмінець|Destroyer|Эсминец
Стелс-корвет|Stealth Corvette|Стелс-корвет
Ударний есмінець|Strike Destroyer|Ударный эсминец
Артилерійський есмінець|Artillery Destroyer|Артиллерийский эсминец
Легкий крейсер|Light Cruiser|Лёгкий крейсер
Носій дронів|Drone Carrier|Носитель дронов
Крейсер|Cruiser|Крейсер
Важкий крейсер|Heavy Cruiser|Тяжёлый крейсер
Авіанесучий крейсер|Carrier Cruiser|Авианесущий крейсер
Ескортний авіаносець|Escort Carrier|Эскортный авианосец
Лінійний крейсер|Battlecruiser|Линейный крейсер
Лінкор підтримки|Support Battleship|Линкор поддержки
Артилерійський лінкор|Artillery Battleship|Артиллерийский линкор
Командний крейсер|Command Cruiser|Командный крейсер
Лінкор|Battleship|Линкор
Важкий авіаносець|Heavy Carrier|Тяжёлый авианосец
Облоговий монітор|Siege Monitor|Осадный монитор
Ракетний дредноут|Missile Dreadnought|Ракетный дредноут
Флагманський лінкор|Flagship Battleship|Флагманский линкор
Авіаносець-фортеця|Fortress Carrier|Авианосец-крепость
Флагманський авіаносець «Бастіон»|Flagship Carrier “Bastion”|Флагманский авианосец «Бастион»
Орбітальний монітор «Егіда»|Orbital Monitor “Aegis”|Орбитальный монитор «Эгида»
Дредноут класу «Імператор»|“Emperor” Dreadnought|Дредноут класса «Император»
Важкий крейсер прориву «Валькірія»|Breakthrough Cruiser “Valkyrie”|Тяжёлый крейсер прорыва «Валькирия»
Супер-авіаносець «Геліос»|Supercarrier “Helios”|Суперавианосец «Гелиос»
Зоряний руйнівник «Немезида»|Star Destroyer “Nemesis”|Звёздный разрушитель «Немезида»
Цитадель класу «Колос»|“Colossus” Citadel|Цитадель класса «Колосс»
Титан класу «Левіафан»|“Leviathan” Titan|Титан класса «Левиафан»
Важкий Джаггернаут «Цербер»|Heavy Juggernaut “Cerberus”|Тяжёлый Джаггернаут «Цербер»
Ковчег Предтеч «Омега»|Precursor Ark “Omega”|Ковчег Предтеч «Омега»
Пожирач Зірок «Апокаліпсис»|Star Eater “Apocalypse”|Пожиратель Звёзд «Апокалипсис»
Астероїдна|Asteroid|Астероидная
Мертвий світ|Dead World|Мёртвый мир
Пустельна|Desert|Пустынная
Крижана|Ice|Ледяная
Землеподібна|Terran|Землеподобная
Токсична|Toxic|Токсичная
Вулканічна|Volcanic|Вулканическая
Океанічна|Oceanic|Океаническая
Джунглі|Jungle|Джунгли
Штормова|Storm|Штормовая
Припливно замкнена|Tidally Locked|Приливно захваченная
Грибна|Fungal|Грибная
Металева|Metallic|Металлическая
Газовий гігант|Gas Giant|Газовый гигант
Супутник-бастіон|Bastion Moon|Спутник-бастион
Кристалічна|Crystalline|Кристаллическая
Фортеця-світ|Fortress World|Мир-крепость
Мегаполіс|Ecumenopolis|Мегаполис
Уламки прадавніх|Ancient Ruins|Обломки древних
Кільцевий світ|Ringworld|Кольцевой мир
Шахта|Mine|Шахта
Кар’єр рідкоземельних руд|Rare Earth Quarry|Карьер редкоземельных руд
Сонячна ферма|Solar Farm|Солнечная ферма
Вітрогенераторний масив|Wind Turbine Array|Ветрогенераторный массив
Торговий пост|Trading Post|Торговый пост
Складський термінал|Storage Terminal|Складской терминал
Казарми гарнізону|Garrison Barracks|Казармы гарнизона
Зенітна вежа|Flak Tower|Зенитная башня
Глибинний бур|Deep Drill|Глубинный бур
Газозбірник|Gas Collector|Газосборник
Геотермальна станція|Geothermal Plant|Геотермальная станция
Припливна електростанція|Tidal Power Plant|Приливная электростанция
Торговий порт|Trade Port|Торговый порт
Логістичний хаб|Logistics Hub|Логистический хаб
Щитовий генератор|Shield Generator|Щитовой генератор
Бункерний комплекс|Bunker Complex|Бункерный комплекс
Переробний завод|Refinery|Перерабатывающий завод
Орбітальний траулер астероїдів|Orbital Asteroid Trawler|Орбитальный траулер астероидов
Термоядерний реактор|Fusion Reactor|Термоядерный реактор
Орбітальне дзеркало|Orbital Mirror|Орбитальное зеркало
Курортний купол|Resort Dome|Курортный купол
Корпоративний офіс|Corporate Office|Корпоративный офис
Ракетна батарея|Missile Battery|Ракетная батарея
Іонна гармата|Ion Cannon|Ионная пушка
Плазмовий екстрактор|Plasma Extractor|Плазменный экстрактор
Магнітосферний колектор|Magnetosphere Collector|Магнитосферный коллектор
Банк секторів|Sector Bank|Банк секторов
Орбітальна фортеця|Orbital Fortress|Орбитальная крепость
Квантовий дезінтегратор породи|Quantum Rock Disintegrator|Квантовый дезинтегратор породы
Реактор нульової точки|Zero-Point Reactor|Реактор нулевой точки
Галактична біржа|Galactic Exchange|Галактическая биржа
Планетарна цитадель|Planetary Citadel|Планетарная цитадель
Гравітаційний розщеплювач ядра|Gravity Core Splitter|Гравитационный расщепитель ядра
Колектор антиматерії|Antimatter Collector|Коллектор антиматерии
Монополія Предтеч|Precursor Monopoly|Монополия Предтеч
Генератор планетарного щита|Planetary Shield Generator|Генератор планетарного щита
Зоряний перетворювач матерії|Stellar Matter Converter|Звёздный преобразователь материи
Сфера Дайсона|Dyson Sphere|Сфера Дайсона
Нексус Вільних Світів|Free Worlds Nexus|Нексус Свободных Миров
Бастіон Вічності|Bastion of Eternity|Бастион Вечности
Автоматичний лазерний ДОТ|Automated Laser Pillbox|Автоматический лазерный ДОТ
Орбітальне мінне поле|Orbital Minefield|Орбитальное минное поле
Сенсорний бастіон|Sensor Bastion|Сенсорный бастион
Батарея гаусс-перехоплювачів|Gauss Interceptor Battery|Батарея гаусс-перехватчиков
Плазмовий зенітний комплекс|Plasma Flak Complex|Плазменный зенитный комплекс
Фазовий відбивач|Phase Reflector|Фазовый отражатель
Сингулярна оборонна матриця|Singularity Defense Matrix|Сингулярная оборонная матрица
Гравітаційний форт|Gravity Fort|Гравитационный форт
Імпульсний лазер|Pulse Laser|Импульсный лазер
Легкий випромінювач|Light Emitter|Лёгкий излучатель
Рубіновий лазер|Ruby Laser|Рубиновый лазер
Автогармата|Autocannon|Автопушка
Кулеметна турель|Machine Gun Turret|Пулемётная турель
Гармата Вулкан|Vulcan Cannon|Пушка Вулкан
Легка ракетниця|Light Rocket Launcher|Лёгкая ракетница
Касетна установка|Cluster Launcher|Кассетная установка
Некеруючі ракети|Unguided Rockets|Неуправляемые ракеты
Іскровий розрядник|Spark Discharger|Искровой разрядник
Магнітний прискорювач|Magnetic Accelerator|Магнитный ускоритель
Оптичний фокусатор|Optical Focuser|Оптический фокусатор
Здвоєний лазер|Twin Laser|Спаренный лазер
Імпульсна батарея|Pulse Battery|Импульсная батарея
Аргоновий лазер|Argon Laser|Аргоновый лазер
Важка гармата Гаусса|Heavy Gauss Cannon|Тяжёлая пушка Гаусса
Бронебійна автогармата|AP Autocannon|Бронебойная автопушка
Скорострільна гармата|Rapid-Fire Cannon|Скорострельная пушка
Плазмовий імпульсник|Plasma Pulser|Плазменный импульсник
Дуговий плазмомет|Arc Plasma Thrower|Дуговой плазмомёт
Важка ракетна установка|Heavy Missile Launcher|Тяжёлая ракетная установка
Залповий ракетомет|Salvo Rocket Launcher|Залповый ракетомёт
Електромагнітна гармата|Electromagnetic Cannon|Электромагнитная пушка
Термічний промінь|Thermal Beam|Термический луч
Променевий лазер|Beam Laser|Лучевой лазер
Ультрафіолетовий різак|Ultraviolet Cutter|Ультрафиолетовый резак
Рейкотрон|Railgun|Рейкотрон
Важкий рейкотрон|Heavy Railgun|Тяжёлый рейкотрон
Плазмова гармата|Plasma Cannon|Плазменная пушка
Високотемпературний випромінювач|High-Temperature Emitter|Высокотемпературный излучатель
Бронебійні торпеди|AP Torpedoes|Бронебойные торпеды
Навідні ракети «Шершень»|“Hornet” Guided Missiles|Управляемые ракеты «Шершень»
Важка плазмова гармата|Heavy Plasma Cannon|Тяжёлая плазменная пушка
Каскадний плазмотрон|Cascade Plasmatron|Каскадный плазмотрон
Торпедний апарат|Torpedo Tube|Торпедный аппарат
Важкі фазові торпеди|Heavy Phase Torpedoes|Тяжёлые фазовые торпеды
Гамма-лазер|Gamma Laser|Гамма-лазер
Квантовий мас-драйвер|Quantum Mass Driver|Квантовый масс-драйвер
Кінетичний руйнівник|Kinetic Destroyer|Кинетический разрушитель
Рентгенівський випромінювач|X-Ray Emitter|Рентгеновский излучатель
Тахіонний спис|Tachyon Lance|Тахионное копьё
Гіпершвидкісний мас-драйвер|Hypervelocity Mass Driver|Гиперскоростной масс-драйвер
Зоряний плазмомет|Stellar Plasma Thrower|Звёздный плазмомёт
Термоядерна торпеда|Fusion Torpedo|Термоядерная торпеда
Фотонний дезінтегратор|Photon Disintegrator|Фотонный дезинтегратор
Орбітальний рельсотрон|Orbital Railgun|Орбитальный рельсотрон
Сонячний випалювач|Solar Scorcher|Солнечный выжигатель
Боєголовка «Судний день»|“Doomsday” Warhead|Боеголовка «Судный день»
Аннігілятор антиматерії|Antimatter Annihilator|Аннигилятор антиматерии
Гравітаційний розривач|Gravity Ripper|Гравитационный разрыватель
Квантовий промінь смерті|Quantum Death Ray|Квантовый луч смерти
Сингулярна торпеда|Singularity Torpedo|Сингулярная торпеда
Променевий дезінтегратор Предтеч|Precursor Beam Disintegrator|Лучевой дезинтегратор Предтеч
Гармата Порожнечі|Void Cannon|Пушка Пустоты
Серце Наднової|Heart of the Supernova|Сердце Сверхновой
Космічний пожирач|Cosmic Devourer|Космический пожиратель
Точкова лазерна турель|Point-Defense Laser|Точечная лазерная турель
Зенітна установка|Flak Mount|Зенитная установка
Постановник перешкод|Jammer|Постановщик помех
Міні-ракетниця|Mini Rocket Pod|Мини-ракетница
Іскрова турель|Spark Turret|Искровая турель
Радіоглушник|Radio Jammer|Радиоглушитель
Мікроракетний блок|Micro-Missile Pod|Микроракетный блок
Плазмомет|Plasma Thrower|Плазмомёт
Сенсорний глушник|Sensor Jammer|Сенсорный глушитель
Здвоєна зенітка|Twin Flak Gun|Спаренная зенитка
Лазерний перехоплювач|Laser Interceptor|Лазерный перехватчик
Імпульсний пригнічувач|Pulse Suppressor|Импульсный подавитель
Швидкострільна лазерна батарея|Rapid Laser Battery|Скорострельная лазерная батарея
Рій дронів-ракет|Missile Drone Swarm|Рой дронов-ракет
Автоматична гармата ППО|Automated AA Cannon|Автоматическая пушка ПВО
Генератор хибних цілей|Decoy Generator|Генератор ложных целей
Автоматичний рейкотрон ППО|Automated AA Railgun|Автоматический рейкотрон ПВО
Генератор фантомів|Phantom Generator|Генератор фантомов
Спрямований плазмовий різак|Directed Plasma Cutter|Направленный плазменный резак
Касетний рій|Cluster Swarm|Кассетный рой
Термоплазмовий резак|Thermoplasma Cutter|Термоплазменный резак
Розумний рій камікадзе|Smart Kamikaze Swarm|Умный рой камикадзе
Захисна лазерна сітка|Defensive Laser Grid|Защитная лазерная сеть
Нейро-пригнічувач систем|Neuro System Suppressor|Нейроподавитель систем
Квантовий дестабілізатор систем|Quantum System Destabilizer|Квантовый дестабилизатор систем
Зенітний комплекс «Валькірія»|“Valkyrie” AA Complex|Зенитный комплекс «Валькирия»
Орбітальний уламок зірки|Orbital Star Shard|Орбитальный осколок звезды
Хроно-аномалія Предтеч|Precursor Chrono-Anomaly|Хроноаномалия Предтеч
Титанова броня|Titanium Armor|Титановая броня
Дефлекторний щит|Deflector Shield|Дефлекторный щит
Теплові пастки|Heat Decoys|Тепловые ловушки
Сталеві пластини|Steel Plates|Стальные пластины
Базовий енергобар’єр|Basic Energy Barrier|Базовый энергобарьер
Дипольні відбивачі|Chaff|Дипольные отражатели
Композитна броня|Composite Armor|Композитная броня
Посилений енергощит|Reinforced Energy Shield|Усиленный энергощит
Генератор димової плазми|Plasma Smoke Generator|Генератор дымовой плазмы
Керамічна броня|Ceramic Armor|Керамическая броня
Магнітний дефлектор|Magnetic Deflector|Магнитный дефлектор
Поглинач радарів|Radar Absorber|Поглотитель радаров
Реактивна броня|Reactive Armor|Реактивная броня
Фазовий щит|Phase Shield|Фазовый щит
Багатошаровий композит|Layered Composite|Многослойный композит
Спектральне маскування|Spectral Camouflage|Спектральная маскировка
Нейтронна броня|Neutron Armor|Нейтронная броня
Маскувальне поле|Cloaking Field|Маскировочное поле
Каскадний енергощит|Cascade Energy Shield|Каскадный энергощит
Важка титан-вольфрамова плита|Heavy Titanium-Tungsten Plate|Тяжёлая титано-вольфрамовая плита
Адаптивний багатошаровий щит|Adaptive Layered Shield|Адаптивный многослойный щит
Абляційна кристалічна броня|Ablative Crystal Armor|Абляционная кристаллическая броня
Фазовий зсув корпусу|Hull Phase Shift|Фазовый сдвиг корпуса
Плазмовий бар’єр|Plasma Barrier|Плазменный барьер
Сингулярний поглинач удару|Singularity Impact Absorber|Сингулярный поглотитель удара
Жива нано-броня|Living Nano-Armor|Живая наноброня
Егіда Вічності|Aegis of Eternity|Эгида Вечности
Непробивна матерія Предтеч|Impenetrable Precursor Matter|Непробиваемая материя Предтеч
Колоніальна адміністрація|Colonial Administration|Колониальная администрация
Командний штаб флоту|Fleet Command HQ|Командный штаб флота
Квантове стиснення кредитів|Quantum Credit Compression|Квантовое сжатие кредитов
Лазерна зброя|Laser Weapons|Лазерное оружие
Кінетична зброя|Kinetic Weapons|Кинетическое оружие
Плазмова фізика|Plasma Physics|Плазменная физика
Ракетні системи|Missile Systems|Ракетные системы
Щити|Shields|Щиты
Металургія броні|Armor Metallurgy|Металлургия брони
Радіоелектронна боротьба|Electronic Warfare|Радиоэлектронная борьба
Тактика капітальних кораблів|Capital Ship Tactics|Тактика капитальных кораблей
Конвеєрне складання|Assembly Line|Конвейерная сборка
Загальне суднобудування|General Shipbuilding|Общее судостроение
Планетарний видобуток|Planetary Mining|Планетарная добыча
Квантова енергетика|Quantum Energy|Квантовая энергетика
Автоматичні бури|Automated Drills|Автоматические буры
Галактична торгівля|Galactic Trade|Галактическая торговля
Фортифікація|Fortification|Фортификация
Інженерія колоній|Colony Engineering|Инженерия колоний
Глибока навігація|Deep Navigation|Глубокая навигация
Глибоке сканування|Deep Scanning|Глубокое сканирование
Оперативна логістика|Operational Logistics|Оперативная логистика
Нано-переробка|Nano Recycling|Нанопереработка
Ощадна збірка|Efficient Assembly|Экономная сборка
Імператор Август Соляріс|Emperor Augustus Solaris|Император Август Солярис
`.trim().split("\n").map(r=>r.split("|"));
const FIRST=["Тит|Titus|Тит","Аврелій|Aurelius|Аврелий","Кассій|Cassius|Кассий","Максимус|Maximus|Максимус","Люцій|Lucius|Луций","Октавій|Octavius|Октавий","Валерій|Valerius|Валерий","Марк|Marcus|Марк","Север|Severus|Север","Юлій|Julius|Юлий"],
LAST=["Соляріс|Solaris|Солярис","Небула|Nebula|Небула","Квазар|Quasar|Квазар","Войд|Void|Войд","Астраліс|Astralis|Астралис","Нова|Nova|Нова","Зеніт|Zenith|Зенит","Екліпс|Eclipse|Эклипс","Космос|Cosmos|Космос","Орбіта|Orbit|Орбита"];
for(const f of FIRST)for(const l of LAST){const a=f.split("|"),z=l.split("|");ROWS.push([0,1,2].map(i=>a[i]+" "+z[i]))}
window.I18N={uk:{},en:Object.fromEntries(ROWS.map(r=>[r[0],r[1]])),ru:Object.fromEntries(ROWS.map(r=>[r[0],r[2]]))};

const FLAG={
 uk:'<svg class="inline-block w-4 h-3 rounded-[2px] shrink-0" viewBox="0 0 16 12"><rect width="16" height="6" fill="#0057b7"/><rect y="6" width="16" height="6" fill="#ffd700"/></svg>',
 en:'<svg class="inline-block w-4 h-3 rounded-[2px] shrink-0" viewBox="0 0 16 12"><rect width="16" height="12" fill="#012169"/><path d="M0 0l16 12M16 0L0 12" stroke="#fff" stroke-width="2.2"/><path d="M0 0l16 12M16 0L0 12" stroke="#c8102e" stroke-width="1.2"/><path d="M8 0v12M0 6h16" stroke="#fff" stroke-width="3.6"/><path d="M8 0v12M0 6h16" stroke="#c8102e" stroke-width="2"/></svg>',
 ru:'<svg class="inline-block w-4 h-3 rounded-[2px] shrink-0" viewBox="0 0 16 12"><rect width="16" height="4" fill="#fff"/><rect y="4" width="16" height="4" fill="#0039a6"/><rect y="8" width="16" height="4" fill="#d52b1e"/></svg>'
};
const LANGS={uk:[FLAG.uk,"Українська"],en:[FLAG.en,"English"],ru:[FLAG.ru,"Русский"]};

let lang="uk";try{lang=localStorage.getItem("es_lang")||"uk"}catch(e){}
if(!LANGS[lang])lang="uk";
document.documentElement.lang=lang;
// одна регулярка з усіх фраз, довші перші; межі не дають замінити частину слова
const L="А-ЯІЇЄҐа-яіїєґ’",esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
const RX=new RegExp(`(?<![${L}])(${ROWS.map(r=>r[0]).sort((a,b)=>b.length-a.length).map(esc).join("|")})(?![${L}])`,"g");
const tr=s=>lang==="uk"?s:s.replace(RX,k=>window.I18N[lang][k]??k);
// оригінал кожного вузла зберігається, щоб перемикати мови без перезавантаження
const store=new WeakMap();
function put(node,key,value,write){let m=store.get(node);if(!m)store.set(node,m={});let e=m[key];
 if(!e||value!==e.out)e=m[key]={src:value};e.out=tr(e.src);if(e.out!==value)write(e.out)}
const skip=el=>!el||el.closest('[translate="no"],script,style,textarea,[data-lang-menu]');
function walk(n){
 if(n.nodeType===3){if(!skip(n.parentElement))put(n,"t",n.data,v=>n.data=v);return}
 if(n.nodeType!==1)return;
 if(!skip(n))for(const a of["placeholder","title","aria-label"])if(n.hasAttribute(a))put(n,a,n.getAttribute(a),v=>n.setAttribute(a,v));
 n.childNodes.forEach(walk)}
function menu(){document.querySelectorAll("[data-lang-menu]").forEach(box=>{if(box.dataset.lang===lang&&box.firstChild)return;box.dataset.lang=lang;
 box.innerHTML=`<span class="relative inline-block text-left"><button type="button" data-lang-toggle aria-haspopup="true" class="flex items-center gap-1 rounded-lg border border-slate-600 bg-[#0b1120] px-2 py-1 text-sm text-slate-100"><span>${LANGS[lang][0]}</span><span>${lang.toUpperCase()}</span><span>▾</span></button><span data-lang-list class="hidden absolute right-0 top-full mt-1 z-50 w-44 rounded-lg border border-cyan-500/50 bg-[#0d1424] p-1 shadow-xl">${Object.entries(LANGS).map(([k,[f,n]])=>`<button type="button" data-lang-set="${k}" class="flex w-full items-center gap-2 rounded px-2 py-1.5 text-sm text-slate-100 hover:bg-slate-700"><span>${f}</span><span class="flex-1 text-left">${n}</span><span class="text-cyan-300">${k===lang?"✓":""}</span></button>`).join("")}</span></span>`})}
function setLang(k){if(!LANGS[k])return;lang=k;try{localStorage.setItem("es_lang",k)}catch(e){}document.documentElement.lang=k;walk(document.body);menu()}
window.esSetLang=setLang;
document.addEventListener("click",e=>{const set=e.target.closest("[data-lang-set]"),t=e.target.closest("[data-lang-toggle]"),own=t&&t.nextElementSibling;
 document.querySelectorAll("[data-lang-list]").forEach(l=>{if(l!==own)l.classList.add("hidden")});
 if(own)own.classList.toggle("hidden");if(set)setLang(set.dataset.langSet)});
function start(){walk(document.body);menu();
 new MutationObserver(list=>{for(const m of list){if(m.type==="childList")m.addedNodes.forEach(walk);else if(m.type==="characterData")walk(m.target)}menu()})
  .observe(document.body,{childList:true,subtree:true,characterData:true})}
if(document.body)start();else document.addEventListener("DOMContentLoaded",start)})();
