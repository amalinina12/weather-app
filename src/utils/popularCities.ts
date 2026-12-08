
import type { City } from '../types/weather';
import type { Language } from './i18n';

interface PopularCityEntry {
  id: number;
  nameUk: string;
  nameEn: string;
  countryUk: string;
  countryEn: string;
  countryCode: string;
  admin1Uk?: string;
  admin1En?: string;
  latitude: number;
  longitude: number;
  population: number;
}

const POPULAR_CITIES: PopularCityEntry[] = [
  // Найбільші міста України
  { id: 703448, nameUk: 'Київ', nameEn: 'Kyiv', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'Київ', admin1En: 'Kyiv', latitude: 50.4501, longitude: 30.5234, population: 2952301 },
  { id: 706483, nameUk: 'Харків', nameEn: 'Kharkiv', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'Харківська область', admin1En: 'Kharkiv Oblast', latitude: 49.9935, longitude: 36.2304, population: 1421125 },
  { id: 698740, nameUk: 'Одеса', nameEn: 'Odesa', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'Одеська область', admin1En: 'Odesa Oblast', latitude: 46.4825, longitude: 30.7233, population: 1010537 },
  { id: 709930, nameUk: 'Дніпро', nameEn: 'Dnipro', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'Дніпропетровська область', admin1En: 'Dnipropetrovsk Oblast', latitude: 48.4647, longitude: 35.0462, population: 968502 },
  { id: 709717, nameUk: 'Донецьк', nameEn: 'Donetsk', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'Донецька область', admin1En: 'Donetsk Oblast', latitude: 48.0159, longitude: 37.8028, population: 901645 },
  { id: 702550, nameUk: 'Львів', nameEn: 'Lviv', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'Львівська область', admin1En: 'Lviv Oblast', latitude: 49.8397, longitude: 24.0297, population: 717273 },
  { id: 687700, nameUk: 'Запоріжжя', nameEn: 'Zaporizhzhia', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'Запорізька область', admin1En: 'Zaporizhzhia Oblast', latitude: 47.8388, longitude: 35.1396, population: 710052 },
  { id: 703845, nameUk: 'Кривий Ріг', nameEn: 'Kryvyi Rih', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'Дніпропетровська область', admin1En: 'Dnipropetrovsk Oblast', latitude: 47.9105, longitude: 33.3918, population: 603904 },
  { id: 700569, nameUk: 'Миколаїв', nameEn: 'Mykolaiv', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'Миколаївська область', admin1En: 'Mykolaiv Oblast', latitude: 46.975, longitude: 31.9946, population: 470011 },
  { id: 701822, nameUk: 'Маріуполь', nameEn: 'Mariupol', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'Донецька область', admin1En: 'Donetsk Oblast', latitude: 47.0971, longitude: 37.5434, population: 425681 },
  { id: 702658, nameUk: 'Луганськ', nameEn: 'Luhansk', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'Луганська область', admin1En: 'Luhansk Oblast', latitude: 48.574, longitude: 39.3078, population: 397677 },
  { id: 689558, nameUk: 'Вінниця', nameEn: 'Vinnytsia', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'Вінницька область', admin1En: 'Vinnytsia Oblast', latitude: 49.2331, longitude: 28.4682, population: 369739 },
  { id: 694423, nameUk: 'Севастополь', nameEn: 'Sevastopol', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'Севастополь', admin1En: 'Sevastopol', latitude: 44.6167, longitude: 33.5254, population: 342451 },
  { id: 693805, nameUk: 'Сімферополь', nameEn: 'Simferopol', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'АР Крим', admin1En: 'Crimea', latitude: 44.9521, longitude: 34.1024, population: 340540 },
  { id: 706448, nameUk: 'Херсон', nameEn: 'Kherson', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'Херсонська область', admin1En: 'Kherson Oblast', latitude: 46.6354, longitude: 32.6169, population: 279131 },
  { id: 696643, nameUk: 'Полтава', nameEn: 'Poltava', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'Полтавська область', admin1En: 'Poltava Oblast', latitude: 49.5883, longitude: 34.5514, population: 279593 },
  { id: 710735, nameUk: 'Чернігів', nameEn: 'Chernihiv', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'Чернігівська область', admin1En: 'Chernihiv Oblast', latitude: 51.4982, longitude: 31.2893, population: 282747 },
  { id: 710791, nameUk: 'Черкаси', nameEn: 'Cherkasy', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'Черкаська область', admin1En: 'Cherkasy Oblast', latitude: 49.4444, longitude: 32.0598, population: 269836 },
  { id: 706369, nameUk: 'Хмельницький', nameEn: 'Khmelnytskyi', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'Хмельницька область', admin1En: 'Khmelnytskyi Oblast', latitude: 49.423, longitude: 26.9871, population: 274452 },
  { id: 710719, nameUk: 'Чернівці', nameEn: 'Chernivtsi', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'Чернівецька область', admin1En: 'Chernivtsi Oblast', latitude: 48.2921, longitude: 25.9358, population: 264298 },
  { id: 686967, nameUk: 'Житомир', nameEn: 'Zhytomyr', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'Житомирська область', admin1En: 'Zhytomyr Oblast', latitude: 50.2547, longitude: 28.6587, population: 261624 },
  { id: 692194, nameUk: 'Суми', nameEn: 'Sumy', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'Сумська область', admin1En: 'Sumy Oblast', latitude: 50.9077, longitude: 34.7981, population: 256474 },
  { id: 695594, nameUk: 'Рівне', nameEn: 'Rivne', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'Рівненська область', admin1En: 'Rivne Oblast', latitude: 50.6199, longitude: 26.2516, population: 243873 },
  { id: 707471, nameUk: 'Івано-Франківськ', nameEn: 'Ivano-Frankivsk', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'Івано-Франківська область', admin1En: 'Ivano-Frankivsk Oblast', latitude: 48.9226, longitude: 24.7111, population: 238196 },
  { id: 709929, nameUk: 'Кам\'янське', nameEn: 'Kamianske', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'Дніпропетровська область', admin1En: 'Dnipropetrovsk Oblast', latitude: 48.5113, longitude: 34.6021, population: 226845 },
  { id: 691650, nameUk: 'Тернопіль', nameEn: 'Ternopil', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'Тернопільська область', admin1En: 'Ternopil Oblast', latitude: 49.5535, longitude: 25.5948, population: 225238 },
  { id: 705812, nameUk: 'Кропивницький', nameEn: 'Kropyvnytskyi', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'Кіровоградська область', admin1En: 'Kirovohrad Oblast', latitude: 48.5079, longitude: 32.2623, population: 219676 },
  { id: 702569, nameUk: 'Луцьк', nameEn: 'Lutsk', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'Волинська область', admin1En: 'Volyn Oblast', latitude: 50.7472, longitude: 25.3254, population: 215986 },
  { id: 704147, nameUk: 'Кременчук', nameEn: 'Kremenchuk', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'Полтавська область', admin1En: 'Poltava Oblast', latitude: 49.0658, longitude: 33.41, population: 215271 },
  { id: 712165, nameUk: 'Біла Церква', nameEn: 'Bila Tserkva', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'Київська область', admin1En: 'Kyiv Oblast', latitude: 49.7968, longitude: 30.1311, population: 207273 },
  { id: 690548, nameUk: 'Ужгород', nameEn: 'Uzhhorod', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'Закарпатська область', admin1En: 'Zakarpattia Oblast', latitude: 48.6208, longitude: 22.2879, population: 115449 },
  { id: 690688, nameUk: 'Умань', nameEn: 'Uman', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'Черкаська область', admin1En: 'Cherkasy Oblast', latitude: 48.7484, longitude: 30.2218, population: 81525 },
  { id: 711394, nameUk: 'Бровари', nameEn: 'Brovary', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'Київська область', admin1En: 'Kyiv Oblast', latitude: 50.5111, longitude: 30.7903, population: 109806 },
  { id: 711665, nameUk: 'Бориспіль', nameEn: 'Boryspil', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'Київська область', admin1En: 'Kyiv Oblast', latitude: 50.345, longitude: 30.9558, population: 64117 },
  { id: 688533, nameUk: 'Ялта', nameEn: 'Yalta', countryUk: 'Україна', countryEn: 'Ukraine', countryCode: 'UA', admin1Uk: 'АР Крим', admin1En: 'Crimea', latitude: 44.4952, longitude: 34.1663, population: 78200 },

  // Популярні міста світу (охоплюють усі літери алфавіту)
  { id: 1850147, nameUk: 'Токіо', nameEn: 'Tokyo', countryUk: 'Японія', countryEn: 'Japan', countryCode: 'JP', admin1Uk: 'Токіо', admin1En: 'Tokyo', latitude: 35.6895, longitude: 139.6917, population: 37400000 },
  { id: 1273294, nameUk: 'Делі', nameEn: 'Delhi', countryUk: 'Індія', countryEn: 'India', countryCode: 'IN', admin1Uk: 'Делі', admin1En: 'Delhi', latitude: 28.6519, longitude: 77.2315, population: 32900000 },
  { id: 1796236, nameUk: 'Шанхай', nameEn: 'Shanghai', countryUk: 'Китай', countryEn: 'China', countryCode: 'CN', admin1Uk: 'Шанхай', admin1En: 'Shanghai', latitude: 31.2222, longitude: 121.4581, population: 28500000 },
  { id: 3448439, nameUk: 'Сан-Паулу', nameEn: 'Sao Paulo', countryUk: 'Бразилія', countryEn: 'Brazil', countryCode: 'BR', admin1Uk: 'Сан-Паулу', admin1En: 'Sao Paulo', latitude: -23.5475, longitude: -46.6361, population: 22400000 },
  { id: 3530597, nameUk: 'Мехіко', nameEn: 'Mexico City', countryUk: 'Мексика', countryEn: 'Mexico', countryCode: 'MX', admin1Uk: 'Мехіко', admin1En: 'Mexico City', latitude: 19.4285, longitude: -99.1277, population: 22000000 },
  { id: 360630, nameUk: 'Каїр', nameEn: 'Cairo', countryUk: 'Єгипет', countryEn: 'Egypt', countryCode: 'EG', admin1Uk: 'Каїр', admin1En: 'Cairo', latitude: 30.0626, longitude: 31.2497, population: 21750000 },
  { id: 1816670, nameUk: 'Пекін', nameEn: 'Beijing', countryUk: 'Китай', countryEn: 'China', countryCode: 'CN', admin1Uk: 'Пекін', admin1En: 'Beijing', latitude: 39.9075, longitude: 116.3972, population: 21300000 },
  { id: 5128581, nameUk: 'Нью-Йорк', nameEn: 'New York', countryUk: 'США', countryEn: 'United States', countryCode: 'US', admin1Uk: 'Нью-Йорк', admin1En: 'New York', latitude: 40.7143, longitude: -74.006, population: 18800000 },
  { id: 745044, nameUk: 'Стамбул', nameEn: 'Istanbul', countryUk: 'Туреччина', countryEn: 'Turkey', countryCode: 'TR', admin1Uk: 'Стамбул', admin1En: 'Istanbul', latitude: 41.0138, longitude: 28.9497, population: 15600000 },
  { id: 3435910, nameUk: 'Буенос-Айрес', nameEn: 'Buenos Aires', countryUk: 'Аргентина', countryEn: 'Argentina', countryCode: 'AR', admin1Uk: 'Буенос-Айрес', admin1En: 'Buenos Aires', latitude: -34.6132, longitude: -58.3772, population: 15300000 },
  { id: 2988507, nameUk: 'Париж', nameEn: 'Paris', countryUk: 'Франція', countryEn: 'France', countryCode: 'FR', admin1Uk: 'Іль-де-Франс', admin1En: 'Ile-de-France', latitude: 48.8534, longitude: 2.3488, population: 11100000 },
  { id: 1835848, nameUk: 'Сеул', nameEn: 'Seoul', countryUk: 'Південна Корея', countryEn: 'South Korea', countryCode: 'KR', admin1Uk: 'Сеул', admin1En: 'Seoul', latitude: 37.566, longitude: 126.9784, population: 9960000 },
  { id: 2643743, nameUk: 'Лондон', nameEn: 'London', countryUk: 'Велика Британія', countryEn: 'United Kingdom', countryCode: 'GB', admin1Uk: 'Англія', admin1En: 'England', latitude: 51.5085, longitude: -0.1257, population: 9648000 },
  { id: 3117735, nameUk: 'Мадрид', nameEn: 'Madrid', countryUk: 'Іспанія', countryEn: 'Spain', countryCode: 'ES', admin1Uk: 'Мадрид', admin1En: 'Madrid', latitude: 40.4165, longitude: -3.7026, population: 6700000 },
  { id: 6167865, nameUk: 'Торонто', nameEn: 'Toronto', countryUk: 'Канада', countryEn: 'Canada', countryCode: 'CA', admin1Uk: 'Онтаріо', admin1En: 'Ontario', latitude: 43.7001, longitude: -79.4163, population: 6300000 },
  { id: 1880252, nameUk: 'Сінгапур', nameEn: 'Singapore', countryUk: 'Сінгапур', countryEn: 'Singapore', countryCode: 'SG', latitude: 1.2897, longitude: 103.8501, population: 5900000 },
  { id: 2147714, nameUk: 'Сідней', nameEn: 'Sydney', countryUk: 'Австралія', countryEn: 'Australia', countryCode: 'AU', admin1Uk: 'Новий Південний Уельс', admin1En: 'New South Wales', latitude: -33.8678, longitude: 151.2073, population: 5300000 },
  { id: 993800, nameUk: 'Йоганнесбург', nameEn: 'Johannesburg', countryUk: 'ПАР', countryEn: 'South Africa', countryCode: 'ZA', admin1Uk: 'Гаутенг', admin1En: 'Gauteng', latitude: -26.2023, longitude: 28.0436, population: 4434827 },
  { id: 5368361, nameUk: 'Лос-Анджелес', nameEn: 'Los Angeles', countryUk: 'США', countryEn: 'United States', countryCode: 'US', admin1Uk: 'Каліфорнія', admin1En: 'California', latitude: 34.0522, longitude: -118.2437, population: 3898747 },
  { id: 2950159, nameUk: 'Берлін', nameEn: 'Berlin', countryUk: 'Німеччина', countryEn: 'Germany', countryCode: 'DE', admin1Uk: 'Берлін', admin1En: 'Berlin', latitude: 52.5244, longitude: 13.4105, population: 3755000 },
  { id: 292223, nameUk: 'Дубай', nameEn: 'Dubai', countryUk: 'ОАЕ', countryEn: 'United Arab Emirates', countryCode: 'AE', admin1Uk: 'Дубай', admin1En: 'Dubai', latitude: 25.0772, longitude: 55.3093, population: 3550000 },
  { id: 3169070, nameUk: 'Рим', nameEn: 'Rome', countryUk: 'Італія', countryEn: 'Italy', countryCode: 'IT', admin1Uk: 'Лаціо', admin1En: 'Lazio', latitude: 41.8919, longitude: 12.5113, population: 2750000 },
  { id: 4887398, nameUk: 'Чикаго', nameEn: 'Chicago', countryUk: 'США', countryEn: 'United States', countryCode: 'US', admin1Uk: 'Іллінойс', admin1En: 'Illinois', latitude: 41.85, longitude: -87.65, population: 2665000 },
  { id: 2761369, nameUk: 'Відень', nameEn: 'Vienna', countryUk: 'Австрія', countryEn: 'Austria', countryCode: 'AT', admin1Uk: 'Відень', admin1En: 'Vienna', latitude: 48.2085, longitude: 16.3721, population: 1980000 },
  { id: 756135, nameUk: 'Варшава', nameEn: 'Warsaw', countryUk: 'Польща', countryEn: 'Poland', countryCode: 'PL', admin1Uk: 'Мазовецьке воєводство', admin1En: 'Masovia', latitude: 52.2298, longitude: 21.0118, population: 1860000 },
  { id: 2911298, nameUk: 'Гамбург', nameEn: 'Hamburg', countryUk: 'Німеччина', countryEn: 'Germany', countryCode: 'DE', admin1Uk: 'Гамбург', admin1En: 'Hamburg', latitude: 53.5507, longitude: 9.993, population: 1850000 },
  { id: 3054643, nameUk: 'Будапешт', nameEn: 'Budapest', countryUk: 'Угорщина', countryEn: 'Hungary', countryCode: 'HU', admin1Uk: 'Будапешт', admin1En: 'Budapest', latitude: 47.4984, longitude: 19.0404, population: 1750000 },
  { id: 3128760, nameUk: 'Барселона', nameEn: 'Barcelona', countryUk: 'Іспанія', countryEn: 'Spain', countryCode: 'ES', admin1Uk: 'Каталонія', admin1En: 'Catalonia', latitude: 41.3888, longitude: 2.159, population: 1620000 },
  { id: 2867714, nameUk: 'Мюнхен', nameEn: 'Munich', countryUk: 'Німеччина', countryEn: 'Germany', countryCode: 'DE', admin1Uk: 'Баварія', admin1En: 'Bavaria', latitude: 48.1374, longitude: 11.5755, population: 1488000 },
  { id: 3173435, nameUk: 'Мілан', nameEn: 'Milan', countryUk: 'Італія', countryEn: 'Italy', countryCode: 'IT', admin1Uk: 'Ломбардія', admin1En: 'Lombardy', latitude: 45.4643, longitude: 9.1895, population: 1370000 },
  { id: 3067696, nameUk: 'Прага', nameEn: 'Prague', countryUk: 'Чехія', countryEn: 'Czechia', countryCode: 'CZ', admin1Uk: 'Прага', admin1En: 'Prague', latitude: 50.088, longitude: 14.4208, population: 1357000 },
  { id: 2800866, nameUk: 'Брюссель', nameEn: 'Brussels', countryUk: 'Бельгія', countryEn: 'Belgium', countryCode: 'BE', admin1Uk: 'Брюссель', admin1En: 'Brussels', latitude: 50.8505, longitude: 4.3488, population: 1220000 },
  { id: 616052, nameUk: 'Єреван', nameEn: 'Yerevan', countryUk: 'Вірменія', countryEn: 'Armenia', countryCode: 'AM', admin1Uk: 'Єреван', admin1En: 'Yerevan', latitude: 40.1811, longitude: 44.5136, population: 1093000 },
  { id: 2673730, nameUk: 'Стокгольм', nameEn: 'Stockholm', countryUk: 'Швеція', countryEn: 'Sweden', countryCode: 'SE', admin1Uk: 'Стокгольм', admin1En: 'Stockholm', latitude: 59.3294, longitude: 18.0687, population: 984000 },
  { id: 281184, nameUk: 'Єрусалим', nameEn: 'Jerusalem', countryUk: 'Ізраїль', countryEn: 'Israel', countryCode: 'IL', admin1Uk: 'Єрусалим', admin1En: 'Jerusalem', latitude: 31.769, longitude: 35.2163, population: 971000 },
  { id: 2759794, nameUk: 'Амстердам', nameEn: 'Amsterdam', countryUk: 'Нідерланди', countryEn: 'Netherlands', countryCode: 'NL', admin1Uk: 'Північна Голландія', admin1En: 'North Holland', latitude: 52.374, longitude: 4.8897, population: 921000 },
  { id: 3094802, nameUk: 'Краків', nameEn: 'Krakow', countryUk: 'Польща', countryEn: 'Poland', countryCode: 'PL', admin1Uk: 'Малопольське воєводство', admin1En: 'Lesser Poland', latitude: 50.0614, longitude: 19.9366, population: 803000 },
  { id: 2925533, nameUk: 'Франкфурт', nameEn: 'Frankfurt', countryUk: 'Німеччина', countryEn: 'Germany', countryCode: 'DE', admin1Uk: 'Гессен', admin1En: 'Hesse', latitude: 50.1155, longitude: 8.6842, population: 773000 },
  { id: 3196359, nameUk: 'Загреб', nameEn: 'Zagreb', countryUk: 'Хорватія', countryEn: 'Croatia', countryCode: 'HR', admin1Uk: 'Загреб', admin1En: 'Zagreb', latitude: 45.8144, longitude: 15.978, population: 767000 },
  { id: 3143244, nameUk: 'Осло', nameEn: 'Oslo', countryUk: 'Норвегія', countryEn: 'Norway', countryCode: 'NO', admin1Uk: 'Осло', admin1En: 'Oslo', latitude: 59.9127, longitude: 10.7461, population: 709000 },
  { id: 264371, nameUk: 'Афіни', nameEn: 'Athens', countryUk: 'Греція', countryEn: 'Greece', countryCode: 'GR', admin1Uk: 'Аттика', admin1En: 'Attica', latitude: 37.9838, longitude: 23.7278, population: 664000 },
  { id: 658225, nameUk: 'Гельсінкі', nameEn: 'Helsinki', countryUk: 'Фінляндія', countryEn: 'Finland', countryCode: 'FI', admin1Uk: 'Уусімаа', admin1En: 'Uusimaa', latitude: 60.1695, longitude: 24.9354, population: 664000 },
  { id: 2964574, nameUk: 'Дублін', nameEn: 'Dublin', countryUk: 'Ірландія', countryEn: 'Ireland', countryCode: 'IE', admin1Uk: 'Ленстер', admin1En: 'Leinster', latitude: 53.3331, longitude: -6.2489, population: 592000 },
  { id: 2267057, nameUk: 'Лісабон', nameEn: 'Lisbon', countryUk: 'Португалія', countryEn: 'Portugal', countryCode: 'PT', admin1Uk: 'Лісабон', admin1En: 'Lisbon', latitude: 38.7167, longitude: -9.1333, population: 545000 },
  { id: 588409, nameUk: 'Таллінн', nameEn: 'Tallinn', countryUk: 'Естонія', countryEn: 'Estonia', countryCode: 'EE', admin1Uk: 'Гар\'юмаа', admin1En: 'Harju', latitude: 59.437, longitude: 24.7535, population: 453000 },
  { id: 2657896, nameUk: 'Цюрих', nameEn: 'Zurich', countryUk: 'Швейцарія', countryEn: 'Switzerland', countryCode: 'CH', admin1Uk: 'Цюрих', admin1En: 'Zurich', latitude: 47.3667, longitude: 8.55, population: 427000 },
  { id: 3083829, nameUk: 'Щецин', nameEn: 'Szczecin', countryUk: 'Польща', countryEn: 'Poland', countryCode: 'PL', admin1Uk: 'Західнопоморське воєводство', admin1En: 'West Pomerania', latitude: 53.4289, longitude: 14.553, population: 391000 },
  { id: 3074603, nameUk: 'Їглава', nameEn: 'Jihlava', countryUk: 'Чехія', countryEn: 'Czechia', countryCode: 'CZ', admin1Uk: 'Височина', admin1En: 'Vysocina', latitude: 49.3961, longitude: 15.5912, population: 52500 },
  { id: 459279, nameUk: 'Юрмала', nameEn: 'Jurmala', countryUk: 'Латвія', countryEn: 'Latvia', countryCode: 'LV', latitude: 56.968, longitude: 23.7704, population: 50800 },
  { id: 3413829, nameUk: 'Рейк\'явік', nameEn: 'Reykjavik', countryUk: 'Ісландія', countryEn: 'Iceland', countryCode: 'IS', latitude: 64.1355, longitude: -21.8954, population: 139000 },
];

export function searchPopularByFirstLetter(
  letter: string,
  lang: Language
): City[] {
  const normalized = letter.trim().toLowerCase();
  if (!normalized) return [];

  return POPULAR_CITIES.filter(
    (city) =>
      city.nameUk.toLowerCase().startsWith(normalized) ||
      city.nameEn.toLowerCase().startsWith(normalized)
  )
    .sort((a, b) => b.population - a.population)
    .slice(0, 10)
    .map((city) => ({
      id: city.id,
      name: lang === 'uk' ? city.nameUk : city.nameEn,
      latitude: city.latitude,
      longitude: city.longitude,
      country: lang === 'uk' ? city.countryUk : city.countryEn,
      countryCode: city.countryCode,
      admin1: lang === 'uk' ? city.admin1Uk : city.admin1En,
      population: city.population,
    }));
}
export function findPopularCity(
  target: Pick<City, 'id' | 'name' | 'latitude' | 'longitude'>,
  lang: Language
): City | null {
  const normalizedName = target.name.trim().toLowerCase();

  const found =
    POPULAR_CITIES.find((c) => c.id === target.id) ??
    POPULAR_CITIES.find(
      (c) =>
        c.nameUk.toLowerCase() === normalizedName ||
        c.nameEn.toLowerCase() === normalizedName
    ) ??
    POPULAR_CITIES.find(
      (c) =>
        Math.abs(c.latitude - target.latitude) < 0.2 &&
        Math.abs(c.longitude - target.longitude) < 0.2
    );

  if (!found) return null;

  return {
    id: found.id,
    name: lang === 'uk' ? found.nameUk : found.nameEn,
    latitude: found.latitude,
    longitude: found.longitude,
    country: lang === 'uk' ? found.countryUk : found.countryEn,
    countryCode: found.countryCode,
    admin1: lang === 'uk' ? found.admin1Uk : found.admin1En,
    population: found.population,
  };
}