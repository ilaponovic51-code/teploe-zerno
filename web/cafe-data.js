// Здесь меняются название, фотографии, меню, цены и контакты.
window.CAFE = {
  name: "Теплое зерно",
  locationLabel: "Кофейня в Пскове",
  description: "Свежесваренный кофе, тёплые круассаны и время выдохнуть.",
  hours: "Ежедневно, с 08:00 до 20:00",
  address: "Псков, исторический центр",
  mapUrl: "https://yandex.ru/maps/?text=Псков%2C%20площадь%20Ленина",
  locationNote: "На карте показан пример места в Пскове.",
  phone: "",
  demoNotice: "Демонстрационный проект",
  pickerPhotoSource: "https://unsplash.com/photos/coffee-with-cream-and-beans-on-a-wooden-table-8RQKwvgUmOE",
  hero: {
    image: "images/hero.jpg",
    alt: "Чашка кофе и круассан на столике",
    focus: "50% 58%",
    steamLeft: "39%",
    steamBottom: "43%",
    source: "https://unsplash.com/photos/FiQUUohIeZU"
  },
  seasonal: "Кленовый латте",
  categories: [
    ["coffee", "Кофе"],
    ["tea", "Чай"],
    ["cake", "Торты"],
    ["dessert", "Десерты"],
    ["breakfast", "Завтраки"]
  ],
  tastes: [
    ["strong", "Крепкий"],
    ["creamy", "Сливочный"],
    ["sweet", "Сладкий"]
  ],
  menu: [
    {
      name: "Ассам", category: "tea", price: 230, size: "400 мл",
      description: "Плотный чёрный чай с медно-янтарным настоем и солодовыми нотами.",
      mood: "Для бодрого начала дня. Содержит кофеин.",
      image: "images/tea-assam.jpg",
      source: "https://unsplash.com/photos/dried-black-tea-leaves-in-an-orange-mug-zD-Bjqcqa_U"
    },
    {
      name: "Эрл Грей", category: "tea", price: 240, size: "400 мл",
      description: "Чёрный чай с бергамотом, цитрусовым ароматом и тёплым янтарным настоем.",
      mood: "Для ароматной паузы днём. Содержит кофеин.",
      image: "images/tea-earl-grey.jpg",
      source: "https://unsplash.com/photos/a-person-is-pouring-tea-into-a-teacup-guNDvQOxbUw"
    },
    {
      name: "Зелёный чай сенча", category: "tea", price: 250, size: "400 мл",
      description: "Светлый настой с травянистым вкусом и лёгкой сладостью.",
      mood: "Для спокойной паузы, когда хочется мягкого вкуса. Содержит кофеин.",
      image: "images/tea-sencha.jpg",
      source: "https://unsplash.com/photos/green-tea-in-glass-pot-and-cup-on-wooden-tray-2T6D_DTitYE"
    },
    {
      name: "Жасминовый зелёный", category: "tea", price: 260, size: "400 мл",
      description: "Светло-золотой настой с мягким вкусом и цветочным ароматом жасмина.",
      mood: "Для неспешного чаепития. Содержит кофеин.",
      image: "images/tea-jasmine.jpg",
      source: "https://unsplash.com/photos/a-cup-of-green-tea-next-to-a-tea-pot-jxIxQSSwCeI"
    },
    {
      name: "Улун", category: "tea", price: 270, size: "400 мл",
      description: "Золотистый настой с мягкими цветочными нотами и долгим послевкусием.",
      mood: "Хорош к десерту. Содержит кофеин.",
      image: "images/tea-oolong.jpg",
      source: "https://unsplash.com/photos/a-glass-of-amber-tea-next-to-a-tea-maker-cDpL6TdYUbI"
    },
    {
      name: "Каркаде", category: "tea", price: 220, size: "400 мл",
      description: "Рубиновый настой из гибискуса с яркой ягодной кислинкой.",
      mood: "Если хочется чего-то освежающего. Без кофеина.",
      image: "images/tea-hibiscus.jpg",
      source: "https://unsplash.com/photos/white-ceramic-mug-with-red-liquid-Px0Us3bKBWo"
    },
    {
      name: "Мятный чай", category: "tea", price: 220, size: "400 мл",
      description: "Светлый травяной настой из мяты с прохладным послевкусием.",
      mood: "Для спокойного вечера. Без кофеина.",
      image: "images/tea-mint.jpg",
      source: "https://unsplash.com/photos/a-cup-of-herbal-tea-with-mint-leaves-WcVLb9HIMrk"
    },
    {
      name: "Шоколадный тарт", category: "dessert", price: 290, size: "110 г",
      description: "Песочная основа и начинка из тёмного шоколада.",
      image: "images/chocolate-tart.jpg",
      source: "https://unsplash.com/photos/chocolate-tart-on-decorative-plate-0ZMvE3oLvJI"
    },
    {
      name: "Булочка с корицей", category: "dessert", price: 240, size: "115 г",
      description: "Мягкая булочка с корицей и сливочной глазурью.",
      image: "images/cinnamon-roll.jpg",
      source: "https://unsplash.com/photos/a-cinnamon-roll-on-a-white-plate-on-a-table-s37dAmMHQC0"
    },
    {
      name: "Печенье с шоколадом", category: "dessert", price: 150, size: "65 г",
      description: "Печенье с кусочками шоколада и мягкой серединкой.",
      image: "images/chocolate-cookie.jpg",
      source: "https://unsplash.com/photos/a-single-chocolate-chip-cookie-on-a-plate-JM9pTTVpo5w"
    },
    {
      name: "Ассорти макарон", category: "dessert", price: 290, size: "3 шт.",
      description: "Миндальное печенье с ванильной, ягодной и шоколадной начинками.",
      image: "images/macarons.jpg",
      source: "https://unsplash.com/photos/a-plate-that-has-a-bunch-of-different-colored-macaroons-on-it-55hro2DHOZA"
    },
    {
      name: "Слойка с ягодами", category: "dessert", price: 260, size: "110 г",
      description: "Слоёное тесто, заварной крем и свежие ягоды.",
      image: "images/berry-pastry.jpg",
      source: "https://unsplash.com/photos/pastry-with-cream-and-fresh-berries-on-a-white-plate-VPL6-8rkm7U"
    },
    {
      name: "Овсянка с бананом", category: "breakfast", price: 290, size: "250 г",
      description: "Овсянка с бананом, черникой и мёдом.",
      image: "images/oats.jpg",
      source: "https://unsplash.com/photos/a-bowl-of-oatmeal-with-blueberries-bananas-and-a-honey-AxFaApz7Dd0"
    },
    {
      name: "Скрэмбл с тостом", category: "breakfast", price: 330, size: "220 г",
      description: "Нежный скрэмбл со сливочным маслом и поджаренным хлебом.",
      image: "images/scrambled-eggs.jpg",
      source: "https://unsplash.com/photos/breakfast-espresso-toast-and-scrambled-eggs-lgSpxwg57wE"
    },
    {
      name: "Вафли с ягодами", category: "breakfast", price: 380, size: "230 г",
      description: "Вафли со свежими ягодами и сливочным кремом.",
      image: "images/berry-waffles.jpg",
      source: "https://unsplash.com/photos/waffles-with-berries-and-cream-on-a-plate-IqZDGvUS8XA"
    },
    {
      name: "Тост с лососем и пашот", category: "breakfast", price: 460, size: "235 г",
      description: "Хрустящий тост с копчёным лососем и яйцом пашот.",
      image: "images/salmon-eggs.jpg",
      source: "https://unsplash.com/photos/poached-eggs-with-smoked-salmon-on-toast-h9vAxAu0f1g"
    },
    {
      name: "Омлет с зеленью", category: "breakfast", price: 340, size: "240 г",
      description: "Омлет с салатом и хрустящим тостом.",
      image: "images/omelette.jpg",
      source: "https://unsplash.com/photos/omelette-with-salad-and-toast-served-on-a-plate-TpdD-DDOF6Q"
    },
    {
      name: "Медовик", category: "cake", price: 330, size: "125 г",
      description: "Медовые коржи, сметанный крем и посыпка из крошки.",
      image: "images/honey-cake.jpg",
      source: "https://unsplash.com/photos/brown-cake-with-assorted-color-candies-Dkenkd-lwkc"
    },
    {
      name: "Чизкейк «Нью-Йорк»", category: "cake", price: 310, size: "120 г",
      description: "Сливочный сыр на хрустящей песочной основе.",
      image: "images/cheesecake.jpg",
      source: "https://unsplash.com/photos/a-slice-of-cheesecake-on-a-plate-em0uZnvKl8M"
    },
    {
      name: "Морковный торт", category: "cake", price: 320, size: "130 г",
      description: "Пряные морковные коржи, грецкие орехи и крем-чиз.",
      image: "images/carrot-cake.jpg",
      source: "https://unsplash.com/photos/carrot-cake-slice-with-pecans-Jk9P3FPskFY"
    },
    {
      name: "Красный бархат", category: "cake", price: 350, size: "125 г",
      description: "Красные бисквитные коржи с лёгким вкусом какао и сливочным кремом.",
      image: "images/velvet-cake.jpg",
      source: "https://unsplash.com/photos/a-piece-of-red-velvet-cake-with-white-frosting-FgDNd1IWalU"
    },
    {
      name: "Шоколадный торт", category: "cake", price: 340, size: "125 г",
      description: "Шоколадный бисквит и ганаш из тёмного шоколада.",
      image: "images/chocolate-cake.jpg",
      source: "https://unsplash.com/photos/chocolate-cake-slice-RdkJlNVPpDU"
    },
    {
      name: "Торт «Тирамису»", category: "cake", price: 360, size: "120 г",
      description: "Савоярди с эспрессо, крем из маскарпоне и какао.",
      image: "images/tiramisu-cake.jpg",
      source: "https://unsplash.com/photos/a-slice-of-tiramisu-cake-with-a-spoon-vImq68bX9Og"
    },
    {
      name: "Лимонный торт", category: "cake", price: 300, size: "110 г",
      description: "Лимонный бисквит с цитрусовой глазурью.",
      image: "images/lemon-cake.jpg",
      source: "https://unsplash.com/photos/slice-of-lemon-cake-with-fresh-lemons-and-candles-EqdoIssKZ1o"
    },
    {
      name: "Матча-торт", category: "cake", price: 370, size: "120 г",
      description: "Зелёный чай матча, нежный бисквит и ванильный крем.",
      image: "images/matcha-cake.jpg",
      source: "https://unsplash.com/photos/green-matcha-cake-and-layered-drink-on-a-wooden-table-fjmZp7uaaGM"
    },
    {
      name: "Клубника со сливками", category: "cake", price: 360, size: "130 г",
      description: "Ванильный бисквит, сливочный крем и клубника.",
      image: "images/strawberry-cake.jpg",
      source: "https://unsplash.com/photos/slice-of-white-cake-with-strawberries-and-cream-1u37JIVw4js"
    },
    {
      name: "Кофейный торт", category: "cake", price: 350, size: "120 г",
      description: "Слоёный бисквит с кофейным кремом.",
      image: "images/coffee-cake.jpg",
      source: "https://unsplash.com/photos/layered-cake-slice-with-coffee-1NZbQJsXit4"
    },
    {
      name: "Матча-чизкейк", category: "cake", price: 380, size: "120 г",
      description: "Сливочный чизкейк с японским чаем матча.",
      image: "images/matcha-cheesecake.jpg",
      source: "https://unsplash.com/photos/matcha-cheesecake-dessert-with-whipped-cream-xI38IU-EXG4"
    },
    {
      name: "Флэт уайт", category: "coffee", price: 250, size: "200 мл",
      description: "Двойной эспрессо и тонкий слой молочной пены.",
      tastes: ["strong","creamy"], image: "images/flat-white.jpg",
      source: "https://unsplash.com/photos/cup-of-cappuccino-2y4tsj5iouQ"
    },
    {
      name: "Айс-латте", category: "coffee", price: 270, size: "300 мл",
      description: "Эспрессо с холодным молоком и кубиками льда.",
      tastes: ["creamy"], image: "images/iced-latte.jpg",
      source: "https://unsplash.com/photos/glass-cup-filled-with-ice-latte-on-tabletop-L-sm1B4L1Ns"
    },
    {
      name: "Шоколадный брауни", category: "dessert", price: 230, size: "95 г",
      description: "Плотный шоколадный десерт с мягкой серединкой.",
      image: "images/brownie.jpg",
      source: "https://unsplash.com/photos/a-rich-chocolate-brownie-on-a-white-plate-yBNwcGFDqBk"
    },
    {
      name: "Гранола с клубникой", category: "breakfast", price: 320, size: "205 г",
      description: "Хрустящая гранола, йогурт и свежая клубника.",
      image: "images/granola.jpg",
      source: "https://unsplash.com/photos/a-bowl-of-yogurt-with-strawberries-and-granola-HOG77nPyA8Y"
    },
    {
      name: "Капучино", category: "coffee", price: 210, size: "250 мл",
      description: "Эспрессо, молоко и плотная бархатная пенка.",
      tastes: ["creamy"], image: "images/cappuccino.jpg", focus: "50% 58%",
      source: "https://unsplash.com/photos/cappuccino-coffee-on-wooden-table-FXRuJRZotWY"
    },
    {
      name: "Кленовый латте", category: "coffee", price: 290, size: "300 мл",
      description: "Мягкий латте с кленовым сиропом и щепоткой корицы.",
      tastes: ["creamy", "sweet"], image: "images/latte.jpg",
      source: "https://unsplash.com/photos/cup-of-latte-_fKOPFA3rJg"
    },
    {
      name: "Двойной эспрессо", category: "coffee", price: 160, size: "60 мл",
      description: "Две порции эспрессо с нотами какао и орехов.",
      tastes: ["strong"], image: "images/espresso.jpg",
      source: "https://unsplash.com/photos/cup-of-espresso-GEUkA1XyKXU"
    },
    {
      name: "Мокка", category: "coffee", price: 270, size: "300 мл",
      description: "Эспрессо, горячее молоко и тёмный шоколад.",
      tastes: ["sweet"], image: "images/mocha.jpg",
      source: "https://unsplash.com/photos/brown-and-white-coffee-cup-hEHNgMKgO-k"
    },
    {
      name: "Фильтр-кофе", category: "coffee", price: 190, size: "250 мл",
      description: "Чёрный кофе со сбалансированным вкусом.",
      tastes: ["strong"], image: "images/filter.jpg",
      source: "https://unsplash.com/photos/flat-lay-photograph-of-black-coffee-pot-and-cup-fIDIgxZpdSM"
    },
    {
      name: "Сливочный круассан", category: "dessert", price: 190, size: "80 г",
      description: "Слоёный круассан на сливочном масле.",
      image: "images/croissant.jpg",
      source: "https://unsplash.com/photos/a-croissant-sits-on-a-plate-on-a-table-0ZVnYrKAwzM"
    },
    {
      name: "Панкейки с ягодами", category: "breakfast", price: 350, size: "220 г",
      description: "Воздушные панкейки со свежими ягодами и сиропом.",
      image: "images/pancakes.jpg",
      source: "https://unsplash.com/photos/a-white-table-topped-with-a-plate-of-pancakes-and-berries--TZol286dOk"
    },
    {
      name: "Тост с авокадо", category: "breakfast", price: 340, size: "190 г",
      description: "Хрустящий хлеб, спелый авокадо и яйцо.",
      image: "images/toast.jpg",
      source: "https://unsplash.com/photos/fried-egg-with-avocado-toast-breakfast-orMrxgkA4EA"
    },
    {
      name: "Американо", category: "coffee", price: 180, size: "250 мл",
      description: "Двойной эспрессо с горячей водой. Чистый вкус с лёгкой горчинкой.",
      tastes: ["strong"],
      image: "images/menu-americano.jpg",
      source: "https://commons.wikimedia.org/wiki/File:Espresso_Americano.jpeg"
    },
    {
      name: "Ванильный латте", category: "coffee", price: 280, size: "300 мл",
      description: "Эспрессо с молоком и ванильным сиропом.",
      tastes: ["creamy","sweet"],
      image: "images/menu-vanilla-latte.jpg",
      source: "https://commons.wikimedia.org/wiki/File:Caffe_Latte_at_Pulse_Cafe.jpg"
    },
    {
      name: "Лавандовый раф", category: "coffee", price: 310, size: "300 мл",
      description: "Эспрессо, сливки, ваниль и лёгкий аромат лаванды.",
      tastes: ["creamy","sweet"],
      image: "images/menu-lavender-raf.jpg",
      source: "https://commons.wikimedia.org/wiki/File:Rafcoffe.jpg",
      credit: {"author":"Serpas1010","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0"}
    },
    {
      name: "Карамельный капучино", category: "coffee", price: 260, size: "250 мл",
      description: "Эспрессо с пышной молочной пеной и карамельным сиропом.",
      tastes: ["creamy","sweet"],
      image: "images/menu-caramel-cappuccino.jpg",
      source: "https://commons.wikimedia.org/wiki/File:Cappuccino_in_original.jpg",
      credit: {"author":"Vee Satayamas","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0"}
    },
    {
      name: "Эспрессо-тоник", category: "coffee", price: 290, size: "300 мл",
      description: "Двойной эспрессо, тоник, лёд и долька лимона.",
      tastes: ["strong"],
      image: "images/menu-espresso-tonic.jpg",
      source: "https://commons.wikimedia.org/wiki/File:Espresso_and_tonic,_COFFEE_CITEN,_Akiha,_Niigata,_Niigata,_Japan,_May_2023.jpg",
      credit: {"author":"Tail furry","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0"}
    },
    {
      name: "Ройбуш", category: "tea", price: 250, size: "400 мл",
      description: "Мягкий красноватый настой с медовым послевкусием.",
      mood: "Без кофеина.",
      image: "images/menu-rooibos.jpg",
      source: "https://commons.wikimedia.org/wiki/File:Cup_of_rooibos_tea_(23427608102).jpg"
    },
    {
      name: "Ромашковый чай", category: "tea", price: 230, size: "400 мл",
      description: "Цветочный настой с лёгким яблочным ароматом.",
      mood: "Без кофеина.",
      image: "images/menu-chamomile.jpg",
      source: "https://commons.wikimedia.org/wiki/File:Glass_of_chamomile_tea.jpg",
      credit: {"author":"Greg","license":"CC BY-SA 2.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0"}
    },
    {
      name: "Имбирный чай с лимоном", category: "tea", price: 260, size: "400 мл",
      description: "Свежий имбирь, лимон и мёд. Пряный вкус с цитрусовой кислинкой.",
      mood: "Без кофеина.",
      image: "images/menu-ginger-lemon.jpg",
      source: "https://unsplash.com/photos/a-cup-of-tea-with-lemon-and-ginger-on-a-table-S50o2-sVDr0"
    },
    {
      name: "Облепиховый чай", category: "tea", price: 280, size: "400 мл",
      description: "Облепиха и апельсин с яркой ягодной кислинкой.",
      mood: "Без кофеина.",
      image: "images/menu-sea-buckthorn.jpg",
      source: "https://commons.wikimedia.org/wiki/File:Sea_buckthorn_infusion,_Hippophae_berry_herbal_tea,_Ayazma,_Crimea.jpg",
      credit: {"author":"Vyacheslav Argenberg","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0"}
    },
    {
      name: "Чай масала", category: "tea", price: 290, size: "400 мл",
      description: "Чёрный чай с молоком, кардамоном, корицей и имбирём.",
      mood: "Содержит кофеин.",
      image: "images/menu-masala.jpg",
      source: "https://commons.wikimedia.org/wiki/File:Chai_In_Sakora.jpg",
      credit: {"author":"Dadhichbittu007","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0"}
    },
    {
      name: "Наполеон", category: "cake", price: 350, size: "130 г",
      description: "Тонкие слоёные коржи с ванильным заварным кремом.",
      image: "images/menu-napoleon.jpg",
      source: "https://commons.wikimedia.org/wiki/File:Mille-feuille_fran%C3%A7ais_1.jpg",
      credit: {"author":"Zantastik","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0"}
    },
    {
      name: "Фисташковый торт с малиной", category: "cake", price: 420, size: "130 г",
      description: "Фисташковый бисквит, малиновая прослойка и сливочный крем.",
      image: "images/menu-pistachio-raspberry.jpg",
      source: "https://unsplash.com/photos/raspberry-cake-Mzy-OjtCI70"
    },
    {
      name: "Чёрный лес", category: "cake", price: 380, size: "135 г",
      description: "Шоколадный бисквит с вишней, взбитыми сливками и шоколадной стружкой.",
      image: "images/menu-black-forest.jpg",
      source: "https://commons.wikimedia.org/wiki/File:Black_Forest_gateau.jpg",
      credit: {"author":"Mikelo","license":"CC BY-SA 2.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0"}
    },
    {
      name: "Баскский чизкейк", category: "cake", price: 390, size: "125 г",
      description: "Запечённый чизкейк с карамельной корочкой и кремовой серединкой.",
      image: "images/menu-basque-cheesecake.jpg",
      source: "https://commons.wikimedia.org/wiki/File:San_Sebastian_Cheesecake.jpg",
      credit: {"author":"Stolbovsky","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0"}
    },
    {
      name: "Кокосовый торт", category: "cake", price: 350, size: "120 г",
      description: "Ванильный бисквит, кокосовый крем и стружка.",
      image: "images/menu-coconut-cake.jpg",
      source: "https://commons.wikimedia.org/wiki/File:A_slice_of_coconut_cake.jpg",
      credit: {"author":"Toby Oxborrow from Kowloon, Hong Kong","license":"CC BY-SA 2.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0"}
    },
    {
      name: "Ванильный эклер", category: "dessert", price: 230, size: "85 г",
      description: "Заварное тесто с ванильным кремом и тонкой глазурью.",
      image: "images/menu-vanilla-eclair.jpg",
      source: "https://commons.wikimedia.org/wiki/File:SOFT_ECLAIR(Vanilla)_-_Fujiya.jpg",
      credit: {"author":"Quercus acuta","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0"}
    },
    {
      name: "Панна-котта с ягодами", category: "dessert", price: 280, size: "135 г",
      description: "Нежный сливочный десерт с ягодным соусом.",
      image: "images/menu-panna-cotta.jpg",
      source: "https://commons.wikimedia.org/wiki/File:Panna_Cotta_with_fresh_berries_(detail).jpg",
      credit: {"author":"Kimberly Vardeman","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0"}
    },
    {
      name: "Шоколадные профитроли", category: "dessert", price: 260, size: "3 шт.",
      description: "Три заварных пирожных со сливочным кремом и шоколадной глазурью.",
      image: "images/menu-profiteroles.jpg",
      source: "https://commons.wikimedia.org/wiki/File:Paris_2e_-_Rue_Vivienne_-_Restaurant_Le_Vaudeville_-_Profiteroles_au_chocolat.jpg"
    },
    {
      name: "Яблочный штрудель", category: "dessert", price: 290, size: "135 г",
      description: "Тонкое тесто и яблочная начинка с корицей и изюмом.",
      image: "images/menu-apple-strudel.jpg",
      source: "https://commons.wikimedia.org/wiki/File:Strudel.jpg",
      credit: {"author":"che","license":"CC BY-SA 2.5","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.5"}
    },
    {
      name: "Банановый кекс", category: "dessert", price: 220, size: "100 г",
      description: "Мягкий кекс из спелых бананов с грецким орехом.",
      image: "images/menu-banana-bread.jpg",
      source: "https://unsplash.com/s/photos/banana-bread"
    },
    {
      name: "Сырники со сметаной", category: "breakfast", price: 360, size: "210 г",
      description: "Творожные сырники со сметаной и ягодным соусом.",
      image: "images/menu-syrniki.jpg",
      source: "https://commons.wikimedia.org/wiki/File:Syrniki6.jpg",
      credit: {"author":"Tatyana Morozyuk, color processing by Off-shell","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0"}
    },
    {
      name: "Шакшука", category: "breakfast", price: 420, size: "290 г",
      description: "Яйца в томатном соусе со сладким перцем, зеленью и тостом.",
      image: "images/menu-shakshuka.jpg",
      source: "https://commons.wikimedia.org/wiki/File:Shakshuka_by_Calliopejen1.jpg",
      credit: {"author":"Calliopejen1","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0"}
    },
    {
      name: "Французские тосты с ягодами", category: "breakfast", price: 370, size: "230 г",
      description: "Поджаренная бриошь со сливочным кремом и ягодами.",
      image: "images/menu-french-toast.jpg",
      source: "https://unsplash.com/photos/a-white-plate-topped-with-french-toast-and-berries-S4_DYDMGouc"
    },
    {
      name: "Овсянка с яблоком и корицей", category: "breakfast", price: 320, size: "240 г",
      description: "Тёплая овсяная каша с яблоком, корицей и ложкой йогурта.",
      image: "images/menu-baked-oats.jpg",
      source: "https://commons.wikimedia.org/wiki/File:Apple_cinnamon_oatmeal_5.jpg",
      credit: {"author":"Shisma","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0"}
    },
    {
      name: "Бриошь с яйцом и сыром", category: "breakfast", price: 390, size: "225 г",
      description: "Мягкая булочка с яйцом, чеддером и салатом.",
      image: "images/menu-breakfast-brioche.jpg",
      source: "https://commons.wikimedia.org/wiki/File:Breakfast_sandwich.jpg",
      credit: {"author":"jeffreyw","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0"}
    }
  ]
};