import React, { useState, useEffect } from 'react';
import { Car, MapPin, Clock, DollarSign, Star, Search, ChevronRight, Users, Wrench, Shield, Zap, Calendar, Key, Fuel, Camera as CameraIcon, ChevronDown, Phone, Mail, Map } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const App = () => {
  const [selectedCar, setSelectedCar] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  // Enhanced car data with detailed specifications
  const cars = [
    {
      id: 1,
      name: 'Tesla Model 3',
      category: 'Электромобиль',
      price: 89,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=800&h=500&fit=crop&crop=center',
      features: ['Автопилот', 'Кожаный салон', 'Панорамная крыша', 'Электропривод', 'Bluetooth'],
      specifications: {
        transmission: 'Автомат',
        engine: 'Электрический',
        power: '283 л.с.',
        acceleration: '5.3 сек',
        range: '568 км',
        doors: 4,
        seats: 5,
        fuelConsumption: '0 л/100км'
      },
      description: 'Инновационный электромобиль с автопилотом и современным дизайном интерьера.',
      available: true
    },
    {
      id: 2,
      name: 'BMW X5',
      category: 'Премиум SUV',
      price: 129,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=500&fit=crop&crop=center',
      features: ['Полный привод', 'Камера заднего вида', 'Климат-контроль', 'Кожаные сиденья', 'Панорамная крыша'],
      specifications: {
        transmission: 'Автомат',
        engine: '3.0L Бензин',
        power: '340 л.с.',
        acceleration: '5.5 сек',
        range: '700 км',
        doors: 5,
        seats: 5,
        fuelConsumption: '9.2 л/100км'
      },
      description: 'Премиальный внедорожник с мощным двигателем и передовыми технологиями безопасности.',
      available: true
    },
    {
      id: 3,
      name: 'Mercedes-Benz S-Class',
      category: 'Люкс седан',
      price: 299,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1511497584788-876760111969?w=800&h=500&fit=crop&crop=center',
      features: ['Массажные сиденья', 'Панорамная крыша', '360° камера', 'AMG пакет', 'Беспроводная зарядка'],
      specifications: {
        transmission: 'Автомат',
        engine: '4.0L V8',
        power: '496 л.с.',
        acceleration: '4.4 сек',
        range: '850 км',
        doors: 4,
        seats: 5,
        fuelConsumption: '11.2 л/100км'
      },
      description: 'Флагманский седан Mercedes-Benz с максимальным уровнем комфорта и технологий.',
      available: true
    },
    {
      id: 4,
      name: 'Porsche 911',
      category: 'Спортивный автомобиль',
      price: 199,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1553440569-bcc63803d038?w=800&h=500&fit=crop&crop=center',
      features: ['Спортивная подвеска', 'Карбоновый интерьер', 'Спортивный выхлоп', 'Кожаные сиденья', 'Панорамная камера'],
      specifications: {
        transmission: 'Автомат',
        engine: '3.0L Твин-турбо',
        power: '450 л.с.',
        acceleration: '3.7 сек',
        range: '650 км',
        doors: 2,
        seats: 4,
        fuelConsumption: '10.8 л/100км'
      },
      description: 'Легендарный спортивный автомобиль с идеальной управляемостью и агрессивным дизайном.',
      available: true
    },
    {
      id: 5,
      name: 'Range Rover Sport',
      category: 'Премиум SUV',
      price: 179,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=500&fit=crop&crop=center',
      features: ['Пневмоподвеска', '4x4 полный привод', 'Кожаный салон', 'Панорамная крыша', 'Термостекла'],
      specifications: {
        transmission: 'Автомат',
        engine: '3.0L Дизель',
        power: '306 л.с.',
        acceleration: '6.2 сек',
        range: '950 км',
        doors: 5,
        seats: 5,
        fuelConsumption: '7.8 л/100км'
      },
      description: 'Идеальное сочетание роскоши, комфорта и внедорожных возможностей.',
      available: true
    },
    {
      id: 6,
      name: 'Audi R8',
      category: 'Суперкар',
      price: 249,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&h=500&fit=crop&crop=center',
      features: ['Полный привод Quattro', 'Карбон-керамика', 'LED матричные фары', 'Спортивные сиденья', 'Аэродинамика'],
      specifications: {
        transmission: 'Автомат',
        engine: '5.2L V10',
        power: '570 л.с.',
        acceleration: '3.2 сек',
        range: '600 км',
        doors: 2,
        seats: 2,
        fuelConsumption: '12.4 л/100км'
      },
      description: 'Немецкий суперкар с потрясающей динамикой и передовыми технологиями.',
      available: false
    }
  ];

  const services = [
    {
      title: 'Прокат авто',
      subtitle: 'от 1 200 руб/сутки',
      icon: Car
    },
    {
      title: 'Прокат авто с водителем',
      subtitle: 'от 230 руб/час',
      icon: Users
    },
    {
      title: 'Прокат авто на свадьбу',
      subtitle: 'от 230 руб/час',
      icon: Calendar
    },
    {
      title: 'Почасовая аренда авто',
      subtitle: 'от 180 руб/час',
      icon: Clock
    },
    {
      title: 'Прокат авто для фотосессий',
      subtitle: 'от 120 руб/час',
      icon: CameraIcon
    },
    {
      title: 'Долгосрочный прокат авто',
      subtitle: 'по согласованию',
      icon: Shield
    }
  ];

  const faqItems = [
    {
      question: "Какой необходим стаж вождения и какие ограничения по возрасту?",
      answer: "Возраст от 21-го года и стаж от 2-х лет. Ограничения (при аренде без водителя) по возрасту и стажу, зависят от выбранного автомобиля. Уточнить эту информацию вы можете у нашего менеджера или на странице автомобиля."
    },
    {
      question: "Нужен ли залог?",
      answer: "Залог равен цене аренды автомобиля за сутки. Залог возвращается, по завершению аренды. При аренде с водителем залог не требуется!"
    },
    {
      question: "Есть ли лимиты по пробегу?",
      answer: "Да, у нас есть лимиты по пробегу, которые зависят от выбранного автомобиля. Цена за перепробег также варьируется. Уточнить эту информацию вы можете у нашего менеджера или на странице автомобиля."
    },
    {
      question: "Что делать, если в автомобиле случилась неисправность?",
      answer: "Безопасность прежде всего: остановитесь в безопасном месте, включите аварийные огни и поставьте знак аварийной остановки, если это необходимо.\nДалее свяжитесь с нами: позвоните к нам по номеру +375 (33) 314-66-75. Мы оперативно окажем вам помощь и дадим дальнейшие инструкции.\nНаши специалисты приедут к вам для устранения неисправности или организуют замену автомобиля.\nЕсли возможно, сделайте фотографии неисправности и места происшествия, чтобы упростить процесс урегулирования."
    },
    {
      question: "Что делать, если не успеваю вернуть автомобиль вовремя?",
      answer: "Свяжитесь с нами: по номеру +375 (33) 314-66-75 и сообщите о задержке. Мы постараемся продлить аренду автомобиля, если это возможно, и уточним стоимость дополнительных часов или дней."
    }
  ];

  const filteredCars = cars.filter(car => 
    car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    car.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const floatVariants = {
    float: {
      y: [-10, 10],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  // Custom Map Component for Minsk
  const MinskMap = () => (
    <div className="relative w-full h-full bg-gradient-to-br from-blue-900/20 to-green-900/20 rounded-lg overflow-hidden">
      {/* Simplified map representation */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-400/10 to-green-400/10">
        {/* River Svisloch */}
        <div className="absolute top-1/3 left-1/4 w-1/2 h-1 bg-blue-400/60 rounded-full transform -translate-y-1/2"></div>
        <div className="absolute top-1/2 left-1/3 w-2/5 h-1 bg-blue-400/60 rounded-full transform -translate-y-1/2 rotate-12"></div>
        
        {/* City center area */}
        <div className="absolute top-1/2 left-1/2 w-16 h-16 bg-yellow-400/20 rounded-full transform -translate-x-1/2 -translate-y-1/2">
          {/* Victory Square representation */}
          <div className="absolute top-1/2 left-1/2 w-8 h-8 bg-red-500/30 rounded-full transform -translate-x-1/2 -translate-y-1/2"></div>
        </div>
        
        {/* Streets */}
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-400/30 transform -translate-y-1/2"></div>
        <div className="absolute top-0 left-1/2 w-0.5 h-full bg-gray-400/30 transform -translate-x-1/2"></div>
        <div className="absolute top-1/3 left-0 w-full h-0.5 bg-gray-400/20 transform -translate-y-1/2 rotate-2"></div>
        <div className="absolute top-2/3 left-0 w-full h-0.5 bg-gray-400/20 transform -translate-y-1/2 -rotate-2"></div>
      </div>
      
      {/* Location marker */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <div className="relative">
          <MapPin className="h-12 w-12 text-red-500 drop-shadow-lg" />
          <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-black/80 px-3 py-2 rounded-lg whitespace-nowrap">
            <span className="text-white text-sm font-medium">ул. Мележа, 3</span>
          </div>
        </div>
      </div>
      
      {/* City label */}
      <div className="absolute top-4 left-4 bg-black/60 px-3 py-1 rounded">
        <span className="text-white text-sm font-semibold">МИНСК</span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-md border-b border-gray-900"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2"
            >
              <Car className="h-8 w-8 text-blue-400" />
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                Level Cars
              </span>
            </motion.div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="hover:text-blue-400 transition-colors text-gray-300">Главная</a>
              <a href="#cars" className="hover:text-blue-400 transition-colors text-gray-300">Авто</a>
              <a href="#services" className="hover:text-blue-400 transition-colors text-gray-300">Услуги</a>
              <a href="#faq" className="hover:text-blue-400 transition-colors text-gray-300">FAQ</a>
              <a href="#contacts" className="hover:text-blue-400 transition-colors text-gray-300">Контакты</a>
            </div>

            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden"
            >
              <div className="w-6 h-6 flex flex-col justify-center items-center">
                <span className={`bg-white block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-0.5'}`}></span>
                <span className={`bg-white block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm my-0.5 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                <span className={`bg-white block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isMenuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-0.5'}`}></span>
              </div>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section with car image */}
      <section id="home" className="relative pt-16 min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          {/* More vibrant and bright car image */}
          <img 
            src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1920&h=1080&fit=crop&crop=center&q=80" 
            alt="Luxury car"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-black"></div>
        </div>
        
        <div className="absolute inset-0">
          <motion.div
            animate={{ 
              scale: [1, 1.05, 1],
              rotate: [0, 1, -1, 0]
            }}
            transition={{ 
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"
          ></motion.div>
          <motion.div
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, -1, 1, 0]
            }}
            transition={{ 
              duration: 25,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
            className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
          ></motion.div>
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Level Cars
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed"
          >
            Сервис аренды премиальных автомобилей. Мы предлагаем автомобили, которые становятся не просто транспортом, 
            а частью вашего стиля и статуса. Широкий выбор моделей от ведущих мировых брендов, индивидуальный подбор 
            и полное сопровождение для вашего комфорта.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <div className="relative w-full sm:w-96">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Поиск автомобиля или категории..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-900/80 border border-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-500"
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-blue-600 to-purple-700 px-8 py-3 rounded-lg font-semibold flex items-center space-x-2 hover:shadow-lg hover:shadow-blue-500/25 transition-all"
            >
              <span>Найти авто</span>
              <ChevronRight className="h-4 w-4" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Почему выбирают нас</h2>
            <p className="text-gray-400 text-lg">Премиальный сервис с гарантией качества и безопасности</p>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              { icon: Shield, title: 'Полная страховка', desc: 'Все автомобили застрахованы' },
              { icon: Wrench, title: 'Техническое обслуживание', desc: 'Регулярное ТО всех авто' },
              { icon: Users, title: 'Поддержка 24/7', desc: 'Всегда на связи' },
              { icon: Zap, title: 'Быстрый выезд', desc: 'Доставка авто в любую точку' }
            ].map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="bg-gray-900 p-6 rounded-xl border border-gray-800 hover:border-blue-600/50 transition-all"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-700 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Cars Section - Moved above Services */}
      <section id="cars" className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Наш автопарк</h2>
            <p className="text-gray-400 text-lg">Выберите идеальный автомобиль для любого случая</p>
          </motion.div>

          <AnimatePresence>
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredCars.map((car) => (
                <motion.div
                  key={car.id}
                  variants={itemVariants}
                  layout
                  whileHover={{ y: -10 }}
                  className={`bg-gray-900 rounded-xl overflow-hidden border ${
                    car.available ? 'border-gray-800 hover:border-blue-600/50' : 'border-red-600/30 opacity-70'
                  } transition-all cursor-pointer`}
                  onClick={() => car.available && setSelectedCar(car)}
                >
                  <motion.div
                    variants={floatVariants}
                    animate="float"
                    className="relative"
                  >
                    <img 
                      src={car.image} 
                      alt={car.name}
                      className="w-full h-48 object-cover"
                    />
                    {!car.available && (
                      <div className="absolute inset-0 bg-red-600/20 flex items-center justify-center">
                        <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                          Недоступно
                        </span>
                      </div>
                    )}
                  </motion.div>
                  
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-xl font-bold">{car.name}</h3>
                        <p className="text-gray-500 text-sm">{car.category}</p>
                      </div>
                      <div className="flex items-center space-x-1 bg-gray-800 px-2 py-1 rounded-full">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-sm font-medium">{car.rating}</span>
                      </div>
                    </div>
                    
                    <p className="text-gray-400 text-sm mb-3">{car.description}</p>
                    
                    <div className="flex flex-wrap gap-1 mb-4">
                      {car.features.slice(0, 3).map((feature, index) => (
                        <span key={index} className="bg-gray-800 text-gray-300 text-xs px-2 py-1 rounded">
                          {feature}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <DollarSign className="h-4 w-4" />
                          <span className="font-semibold text-white">{car.price}$</span>
                          <span>/день</span>
                        </div>
                      </div>
                      {car.available && (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="bg-gradient-to-r from-blue-600 to-purple-700 px-4 py-2 rounded-lg text-sm font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all"
                        >
                          Подробнее
                        </motion.button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 relative bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Наши услуги</h2>
            <p className="text-gray-400 text-lg">Профессиональный сервис для любых ваших потребностей</p>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl border border-gray-800 hover:border-blue-600/30 transition-all cursor-pointer overflow-hidden"
              >
                {/* Hover effect background */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-gradient-to-r from-blue-600 to-purple-700 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <service.icon className="h-7 w-7" />
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-blue-400 transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-xl text-gray-300 font-semibold mb-4">
                    {service.subtitle}
                  </p>
                  
                  <div className="flex items-center text-blue-400 font-semibold group-hover:translate-x-2 transition-transform">
                    <span>Подробнее</span>
                    <ChevronRight className="h-5 w-5 ml-2" />
                  </div>
                </div>
                
                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-4 h-4 bg-gradient-to-r from-blue-600 to-purple-700 rounded-bl-lg"></div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Часто задаваемые вопросы</h2>
            <p className="text-gray-400 text-lg">Ответы на самые популярные вопросы наших клиентов</p>
          </motion.div>

          <div className="space-y-4">
            {faqItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full p-6 text-left flex justify-between items-center hover:bg-gray-800/50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-gray-100">{item.question}</h3>
                  <motion.div
                    animate={{ rotate: openFaq === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-blue-400"
                  >
                    <ChevronDown className="h-5 w-5" />
                  </motion.div>
                </button>
                
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-6 pb-6 text-gray-300"
                    >
                      <p className="whitespace-pre-line">{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacts" className="py-20 relative bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Контакты</h2>
            <p className="text-gray-400 text-lg">Свяжитесь с нами для получения дополнительной информации</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800">
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-700 rounded-lg flex items-center justify-center">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Адрес</h3>
                      <p className="text-gray-300">г.Минск, ул.Мележа, д.3</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-700 rounded-lg flex items-center justify-center">
                      <Phone className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Телефон</h3>
                      <p className="text-gray-300">+375 (33) 314-66-75</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-700 rounded-lg flex items-center justify-center">
                      <Mail className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Email</h3>
                      <p className="text-gray-300">levelcarby@gmail.com</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-800">
                    <h4 className="text-lg font-semibold mb-3">Режим работы</h4>
                    <div className="space-y-2 text-gray-400">
                      <p>Понедельник - Пятница: 9:00 - 20:00</p>
                      <p>Суббота - Воскресенье: 10:00 - 18:00</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-gray-900 p-8 rounded-2xl border border-gray-800"
            >
              <div className="flex items-center space-x-3 mb-6">
                <Map className="h-6 w-6 text-blue-400" />
                <h3 className="text-xl font-semibold">На карте</h3>
              </div>
              <div className="relative bg-gray-800 rounded-lg overflow-hidden h-96">
                <MinskMap />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">Готовы начать путешествие?</h2>
            <p className="text-gray-400 text-lg mb-8">
              Присоединяйтесь к тысячам довольных клиентов и откройте для себя мир с Level Cars
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-blue-600 to-purple-700 px-8 py-4 rounded-lg font-bold text-lg hover:shadow-lg hover:shadow-blue-500/25 transition-all"
            >
              Забронировать сейчас
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Car className="h-8 w-8 text-blue-400" />
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                Level Cars
              </span>
            </div>
            <div className="text-gray-500">
              © 2025 Level Cars. Все права защищены.
            </div>
          </div>
        </div>
      </footer>

      {/* Car Detail Modal */}
      <AnimatePresence>
        {selectedCar && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => setSelectedCar(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-gray-900 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <img 
                  src={selectedCar.image} 
                  alt={selectedCar.name}
                  className="w-full h-64 md:h-80 object-cover"
                />
                <button 
                  onClick={() => setSelectedCar(null)}
                  className="absolute top-4 right-4 bg-black/80 hover:bg-black rounded-full p-2 transition-colors text-white z-10"
                >
                  ✕
                </button>
              </div>
              <div className="p-6 md:p-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                  <div>
                    <h3 className="text-3xl font-bold mb-2">{selectedCar.name}</h3>
                    <p className="text-gray-400 text-lg">{selectedCar.category}</p>
                    <p className="text-gray-300 mt-3 max-w-2xl">{selectedCar.description}</p>
                  </div>
                  <div className="flex items-center space-x-1 bg-gray-800 px-3 py-2 rounded-full mt-4 md:mt-0">
                    <Star className="h-5 w-5 text-yellow-400 fill-current" />
                    <span className="text-lg font-bold">{selectedCar.rating}</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div>
                    <h4 className="text-xl font-semibold mb-4 flex items-center">
                      <Key className="h-5 w-5 mr-2 text-blue-400" />
                      Особенности
                    </h4>
                    <div className="space-y-2">
                      {selectedCar.features.map((feature, index) => (
                        <div key={index} className="flex items-center text-gray-300">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-xl font-semibold mb-4 flex items-center">
                      <Wrench className="h-5 w-5 mr-2 text-purple-400" />
                      Технические характеристики
                    </h4>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Коробка передач:</span>
                        <span className="font-medium">{selectedCar.specifications.transmission}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Двигатель:</span>
                        <span className="font-medium">{selectedCar.specifications.engine}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Мощность:</span>
                        <span className="font-medium">{selectedCar.specifications.power}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Разгон до 100:</span>
                        <span className="font-medium">{selectedCar.specifications.acceleration}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Запас хода:</span>
                        <span className="font-medium">{selectedCar.specifications.range}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Расход:</span>
                        <span className="font-medium">{selectedCar.specifications.fuelConsumption}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Дверей:</span>
                        <span className="font-medium">{selectedCar.specifications.doors}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Мест:</span>
                        <span className="font-medium">{selectedCar.specifications.seats}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6 border-t border-gray-800">
                  <div className="text-4xl font-bold text-blue-400">
                    ${selectedCar.price}<span className="text-lg text-gray-400">/день</span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-blue-600 to-purple-700 px-8 py-4 rounded-lg font-bold text-lg hover:shadow-lg hover:shadow-blue-500/25 transition-all min-w-48"
                  >
                    Забронировать
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
