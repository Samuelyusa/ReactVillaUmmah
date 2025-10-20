import React, { useState, useEffect } from 'react';
import { 
  MapPin, Star, Users, Bed, Sofa, Bath, Wifi, Car, Utensils, House, Phone, Mail, Calendar, 
  Map, Camera, ShoppingBag, Waves, Mountain, TreePine, X, Menu, Home, Image, MapIcon, WavesLadder,HandHelping,
  MessageCircle, ChevronRight, ChevronLeft, MicVocal, Gamepad2, FlameKindling, Instagram
} from 'lucide-react';

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const propertyData = {
    name: "Villa Ummah",
    location: "Komplek Villa Kusuma Pinus No. M-75, Kota Batu, Jawa Timur,  Indonesia",
    description: "Temukan kenyamanan dan kebersamaan di Villa Ummah, pilihan terbaik untuk liburan keluarga, rombongan, atau acara spesial Anda. Terletak di Komplek Villa Kusuma Pinus No. M75, Kota Batu – Malang, villa ini menawarkan suasana sejuk, tenang, dan fasilitas lengkap untuk istirahat yang sempurna.",
    indorSpace: "$299",
    rating: 5,
    reviews: 33,
    bedrooms: 9,
    bathrooms: 9,
    maxGuests: '40++',
    amenities: [
      { icon: <Wifi className="w-5 h-5" />, name: "WiFi Kencang" },
      { icon: <Car className="w-5 h-5" />, name: "Parkir Luas (Hingga 9 Mobil)" },
      { icon: <Utensils className="w-5 h-5" />, name: "Dapur Lengkap" },
      { icon: <WavesLadder className="w-5 h-5" />, name: "Kolam Renang Pribadi Luas" },
      { icon: <HandHelping className="w-5 h-5" />, name: "Musholla Pribadi" },
      { icon: <MicVocal className="w-5 h-5" />, name: "Karaoke" },
      { icon: <Gamepad2 className="w-5 h-5" />, name: "Billiard" },
      { icon: <FlameKindling className="w-5 h-5" />, name: "Gazebo (Rooftop)" }
    ]
  };

  const galleryCategories = {
    exterior: {
      name: "Villa Exterior",
      photos: [
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1615529162924-f86053884619?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1589733955283-77792d413d07?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop"
      ]
    },
    pool: {
      name: "Private Pool",
      photos: [
        "https://images.unsplash.com/photo-1613490795560-f17c23273213?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1618773993099-1f1c5a7e8c8c?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1621972112785-2c87e3d5d7a3?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1621972112798-2c87e3d5d7a3?w=800&h=600&fit=crop"
      ]
    },
    living: {
      name: "Living Room",
      photos: [
        "https://images.unsplash.com/photo-1600210492486-724fe5c6f9a4?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1600210492486-724fe5c6f9a4?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1600210492486-724fe5c6f9a4?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1600210492486-724fe5c6f9a4?w=800&h=600&fit=crop"
      ]
    },
    bedrooms: {
      name: "Kamar Tidur",
      photos: [
        "https://images.unsplash.com/photo-1600210492486-724fe5c6f9a4?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1600210492486-724fe5c6f9a4?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1600210492486-724fe5c6f9a4?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1600210492486-724fe5c6f9a4?w=800&h=600&fit=crop"
      ]
    },
    kitchen: {
      name: "Kitchen & Dining",
      photos: [
        "https://images.unsplash.com/photo-1600210492486-724fe5c6f9a4?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1600210492486-724fe5c6f9a4?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1600210492486-724fe5c6f9a4?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1600210492486-724fe5c6f9a4?w=800&h=600&fit=crop"
      ]
    },
    garden: {
      name: "Garden & Outdoor",
      photos: [
        "https://images.unsplash.com/photo-1600210492486-724fe5c6f9a4?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1600210492486-724fe5c6f9a4?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1600210492486-724fe5c6f9a4?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1600210492486-724fe5c6f9a4?w=800&h=600&fit=crop"
      ]
    }
  };

  const nearbyAttractions = [
    {
      name: "Museum Angkut",
      distance: "1.5 km | 5 mnt",
      description: "Nikmati petualangan seru menjelajahi dunia transportasi dari masa ke masa! Mulai dari mobil klasik, pesawat, sampai area bertema Eropa yang instagramable banget.",
      tips: "Spot foto keluarga paling hits di Batu!" ,
      tips2: "Cocok untuk anak-anak dan orang tua yang suka sejarah & gaya retro." ,
      icon: <Waves className="w-6 h-6 text-blue-600" />
    },
    {
      name: "Jawa Timur Park 1",
      distance: "2 km | 10 mnt",
      description: "Taman hiburan dan edukasi yang seru untuk semua usia! Ada science center, rumah ilusi, hingga wahana menantang.",
      icon: <TreePine className="w-6 h-6 text-green-600" />
    },
    {
      name: "Batu Night Spectacular (BNS)",
      distance: "2.5 km | 12 mnt",
      description: "Wahana malam penuh cahaya dan tawa! Nikmati bianglala, lampion berwarna-warni, dan jajanan khas Batu.",
      icon: <Mountain className="w-6 h-6 text-purple-600" />
    },
    {
      name: "Eco Green Park",
      distance: "2.2 km | 10 mnt",
      description: "Taman edukasi bertema alam dan lingkungan. Ada burung cantik, rumah terbalik, dan permainan seru untuk si kecil.",
      icon: <ShoppingBag className="w-6 h-6 text-red-600" />
    },
    {
      name: "Batu Secret Zoo (Jatim Park 2)",
      distance: "3 km | 10 mnt",
      description: "Kebun binatang modern yang penuh kejutan! Dari singa, harimau, hingga hewan langka yang jarang dilihat.",
      icon: <TreePine className="w-6 h-6 text-green-600" />
    },
    {
      name: "Coban Rondo Waterfall",
      distance: "4 km | 18 mnt",
      description: "Air terjun yang memesona di tengah alam pegunungan Batu. Udara sejuk, pemandangan hijau, dan suasana tenang.",
      icon: <Waves className="w-6 h-6 text-blue-600" />
    },
    {
      name: "Alun-Alun Kota Batu",
      distance: "3.5 km | 15 mnt",
      description: "Tempat favorit warga lokal! Ada bianglala besar, taman bermain anak, dan aneka jajanan malam.",
      icon: <Mountain className="w-6 h-6 text-purple-600" />
    },
    {
      name: "Selecta Recreation Park",
      distance: "5.5 km | 20 mnt",
      description: "Taman klasik penuh bunga warna-warni, kolam renang, dan pemandangan gunung.",
      icon: <Camera className="w-6 h-6 text-yellow-600" />
    },
    {
      name: "Jawa Timur Park 3",
      distance: "4.8 km | 20 mnt",
      description: "Serunya dunia dinosaurus, museum lilin, dan wahana 3D!",
      icon: <TreePine className="w-6 h-6 text-green-600" />
    },
    {
      name: "Kusuma Agro Wisata",
      distance: "3 km | 5mnt",
      description: "Nikmati pengalaman memetik apel dan stroberi langsung dari kebun!",
      icon: <Waves className="w-6 h-6 text-blue-600" />
    }
  ];

  const reviews = [
    {
      name: "Sarah M.",
      date: "June 2024",
      rating: 5,
      comment: "Absolutely perfect for our family vacation! The villa was immaculate, the staff was incredibly helpful, and the location was ideal. Our kids loved the pool and we enjoyed the peaceful surroundings.",
      avatar: "https://ui-avatars.com/api/?name=Sarah+M&background=4f46e5&color=fff"
    },
    {
      name: "David L.",
      date: "May 2024",
      rating: 5,
      comment: "This villa exceeded all our expectations. Spacious, clean, and beautifully decorated. The private pool was a huge hit with our family. Would definitely stay here again!",
      avatar: "https://ui-avatars.com/api/?name=David+L&background=4f46e5&color=fff"
    },
    {
      name: "Emma R.",
      date: "April 2024",
      rating: 4,
      comment: "Wonderful family-friendly villa with great amenities. The location is perfect for exploring the area. Very comfortable and well-maintained property.",
      avatar: "https://ui-avatars.com/api/?name=Emma+R&background=4f46e5&color=fff"
    }
  ];

  const galleryImages = [
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
    "https://images.unsplash.com/photo-1613490795560-f17c23273213?w=800&h=600&fit=crop",
    "https://images.unsplash.com/photo-1600210492486-724fe5c6f9a4?w=800&h=600&fit=crop",
    "https://images.unsplash.com/photo-1589733955283-77792d413d07?w=800&h=600&fit=crop",
    "https://images.unsplash.com/photo-1600210492486-724fe5c6f9a4?w=800&h=600&fit=crop",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop"
  ];

  const contactInfo = {
    phone: "+62 813-3008-1830",
    whatsapp: "+6281330081830",
    text: encodeURIComponent("Assalamualaikum \nHalo, saya ingin menanyakan ketersediaan Villa Ummah untuk tanggal [isi tanggal]. \nApakah masih tersedia? Terima kasih sebelumnya."),
    instagram: "villa_ummah",
    address: "Komplek Villa Kusuma Pinus Blk. M No.75, Kota Batu, Jawa Timur, Indonesia",
    gmapsUrl: "https://maps.app.goo.gl/UV7igMf51Lpx8VEY9"
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  const Navigation = () => (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <House className="w-8 h-8 text-red-500 mr-2" />
            <div className="font-bold text-xl text-gray-900">{propertyData.name}</div>
          </div>
          
          <div className="hidden md:flex items-center space-x-6">
            <a href="#home" className="text-gray-700 hover:text-blue-600 transition-colors">Home</a>
            <button 
              onClick={() => {setCurrentPage('gallery'); setIsMenuOpen(false);}}
              className="text-gray-700 hover:text-blue-600 transition-colors flex items-center space-x-1"
            >
              <Image className="w-4 h-4" />
              <span>Galeri</span>
            </button>
            <button 
              onClick={() => {setCurrentPage('attractions'); setIsMenuOpen(false);}}
              className="text-gray-700 hover:text-blue-600 transition-colors flex items-center space-x-1"
            >
              <MapIcon className="w-4 h-4" />
              <span>Wisata</span>
            </button>
            <button 
              onClick={() => {setCurrentPage('reviews'); setIsMenuOpen(false);}}
              className="text-gray-700 hover:text-blue-600 transition-colors flex items-center space-x-1"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Ulasan</span>
            </button>
            <button 
              onClick={() => {setCurrentPage('contact'); setIsMenuOpen(false);}}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Book Now
            </button>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-blue-600"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <a href="#home" className="text-gray-700 hover:text-blue-600">Home</a>
              <button 
                onClick={() => {setCurrentPage('gallery'); setIsMenuOpen(false);}}
                className="text-gray-700 hover:text-blue-600 flex items-center space-x-2"
              >
                <Image className="w-5 h-5" />
                <span>Gallery</span>
              </button>
              <button 
                onClick={() => {setCurrentPage('attractions'); setIsMenuOpen(false);}}
                className="text-gray-700 hover:text-blue-600 flex items-center space-x-2"
              >
                <MapIcon className="w-5 h-5" />
                <span>Attractions</span>
              </button>
              <button 
                onClick={() => {setCurrentPage('reviews'); setIsMenuOpen(false);}}
                className="text-gray-700 hover:text-blue-600 flex items-center space-x-2"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Reviews</span>
              </button>
              <button 
                onClick={() => {setCurrentPage('contact'); setIsMenuOpen(false);}}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg w-fit"
              >
                Book Now
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );

  const HomePage = () => {

    const [currentHero, setCurrentHero] = useState(0);

    const heroImages = [
      "/images/Front/villa-ummah-hero.webp",
      "/images/Front/villa-ummah-hero-2.webp",
      "/images/Front/villa-ummah-hero-3.webp",
      "/images/Front/villa-ummah-hero-4.webp",
    ];

     useEffect(() => {
      const interval = setInterval(() => {
        setCurrentHero((prev) => (prev + 1) % heroImages.length);
      }, 5000);
      return () => clearInterval(interval);
    }, [heroImages.length]);

  return (
    <>
      <section id="home" className="relative bg-gray-900">
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <img 
          src={heroImages[currentHero]} 
          alt="Villa Ummah Batu Malang" 
          className="w-full h-96 md:h-[500px] object-cover transition-opacity duration-1000 ease-in-out"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-3xl md:text-5xl font-bold mb-4">{propertyData.name}</h1>
            <div className="flex items-center justify-center space-x-2 mb-4">
              <MapPin className="w-5 h-5" />
              <span className="text-lg">{propertyData.location}</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              {renderStars(propertyData.rating)}
              <span className="text-lg">({propertyData.reviews} reviews)</span>
            </div>
          </div>
        </div>
      </section>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Selamat Datang di Villa Ummah</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 text-lg leading-relaxed">{propertyData.description}</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
            <div className="text-center p-4 bg-white rounded-lg shadow-sm">
              <Bed className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="font-semibold">{propertyData.bedrooms} Kamar Tidur</div>
            </div>
            <div className="text-center p-4 bg-white rounded-lg shadow-sm">
              <Bath className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="font-semibold">{propertyData.bathrooms} Kamar Mandi</div>
            </div>
            <div className="text-center p-4 bg-white rounded-lg shadow-sm">
              <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="font-semibold">Hingga {propertyData.maxGuests} Tamu</div>
            </div>
            <div className="text-center p-4 bg-white rounded-lg shadow-sm">
              <Sofa className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="font-semibold">Area Indoor Luas</div>
            </div>
          </div>
        </section>

        <section id="gallery" className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-gray-900">Galeri Foto</h2>
            <button 
              onClick={() => setCurrentPage('gallery')}
              className="text-blue-600 hover:text-blue-700 font-medium flex items-center space-x-1"
            >
              <span>Lihat Semua Foto</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {galleryImages.map((image, index) => (
              <div key={index} className="aspect-video overflow-hidden rounded-lg">
                <img 
                  src={image} 
                  alt={`Villa view ${index + 1}`} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </section>

        <section id="attractions" className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-gray-900">Wisata Terdekat</h2>
            <button 
              onClick={() => setCurrentPage('attractions')}
              className="text-blue-600 hover:text-blue-700 font-medium flex items-center space-x-1"
            >
              <span>Lihat Semua Wisata</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <p className="text-gray-700 text-lg mb-8 mx-auto">
            Jelajahi berbagai destinasi istimewa hanya beberapa menit dari <b>Vila Ummah</b>. Dari keindahan alam yang menenangkan hingga landmark budaya yang memukau — semua siap menghadirkan pengalaman berkesan bagi Anda dan keluarga tercinta.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {nearbyAttractions.slice(0, 6).map((attraction, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    {attraction.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-gray-900 text-lg">{attraction.name}</h3>
                      <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                        {attraction.distance}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">{attraction.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center">
            <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-lg">
              <Map className="w-5 h-5" />
              <span className="font-medium">Semua destinasi wisata ini bisa kamu jelajahi hanya dalam 20 menit dari Villa Ummah!</span>
            </div>
          </div>
        </section>

        <section id="amenities" className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Fasilitas</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {propertyData.amenities.map((amenity, index) => (
              <div key={index} className="flex items-center space-x-3 p-4 bg-white rounded-lg shadow-sm">
                <div className="text-blue-600">{amenity.icon}</div>
                <span className="font-medium text-gray-900">{amenity.name}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="reviews" className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-gray-900">Guest Reviews</h2>
            <button 
              onClick={() => setCurrentPage('reviews')}
              className="text-blue-600 hover:text-blue-700 font-medium flex items-center space-x-1"
            >
              <span>View All Reviews</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-6">
            {reviews.map((review, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                <div className="flex items-start space-x-4">
                  <img 
                    src={review.avatar} 
                    alt={review.name} 
                    className="w-12 h-12 rounded-full"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-gray-900">{review.name}</h3>
                        <p className="text-gray-600 text-sm">{review.date}</p>
                      </div>
                      <div className="flex">{renderStars(review.rating)}</div>
                    </div>
                    <p className="text-gray-700">{review.comment}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section id="contact" className="bg-blue-50 rounded-2xl p-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Booking Sekarang!</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <button
                  onClick={() =>
                    window.open(
                      `https://wa.me/${contactInfo.whatsapp.replace('+', '')}?text=${contactInfo.text}`,
                      '_blank')
                  }
                  className="focus:outline-none"
                >
                  <Phone className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                  <h3 className="font-semibold text-gray-900 mb-2">WhatsApp</h3>
                  <p className="text-gray-700">{contactInfo.phone}</p>
                </button>
              </div>
              <div className="text-center">
                <button
                  onClick={() =>
                    window.open(`https://instagram.com/${contactInfo.instagram}`, '_blank')
                  }
                  className="focus:outline-none"
                >
                  <Instagram className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                  <h3 className="font-semibold text-gray-900 mb-2">Instagram</h3>
                  <p className="text-gray-700">{contactInfo.instagram}</p>
                </button>
              </div>
              <div className="text-center">
                <button
                  onClick={() =>
                    window.open(contactInfo.gmapsUrl, '_blank')
                  }
                  className="focus:outline-none"
                >
                  <MapPin className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                  <h3 className="font-semibold text-gray-900 mb-2">Lokasi</h3>
                  <p className="text-gray-700 text-sm">{contactInfo.address}</p>
                </button>
              </div>
            </div>
            <div className="mt-8 text-center">
              <button 
                onClick={() => 
                  window.open(
                    `https://wa.me/${contactInfo.whatsapp.replace('+', '')}?text=${contactInfo.text}`,
                    '_blank')
                }
                className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors inline-flex items-center"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Cek Ketersediaan di Tanggal Bookingmu!
              </button>
            </div>
          </div>
        </section>
      </main>
    </>
    );
  };

  function GalleryPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Photo Gallery</h1>
        <p className="text-gray-600 text-lg">Explore our beautiful villa through these stunning photos</p>
        <button
          onClick={() => setCurrentPage('home')}
          className="mt-4 text-blue-600 hover:text-blue-700 font-medium flex items-center space-x-1 mx-auto"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>
      </div>

      <div className="space-y-12">
        {Object.entries(galleryCategories).map(([key, category]) => (
          <section key={key} className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-200">{category.name}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {category.photos.map((photo, index) => (
                <div key={index} className="aspect-video overflow-hidden rounded-lg">
                  <img
                    src={photo}
                    alt={`${category.name} ${index + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}

  const AttractionsPage = () => (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Nearby Attractions</h1>
        <p className="text-gray-600 text-lg">Discover amazing places just minutes away from your villa</p>
        <button 
          onClick={() => setCurrentPage('home')}
          className="mt-4 text-blue-600 hover:text-blue-700 font-medium flex items-center space-x-1 mx-auto"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {nearbyAttractions.map((attraction, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                {attraction.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-gray-900 text-lg">{attraction.name}</h3>
                  <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                    {attraction.distance}
                  </span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{attraction.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-8 text-center">
        <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-lg">
          <Map className="w-5 h-5" />
          <span className="font-medium">All attractions are within 30 minutes drive from the villa</span>
        </div>
      </div>
    </main>
  );

  const ReviewsPage = () => (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Guest Reviews</h1>
        <p className="text-gray-600 text-lg">What our guests say about their stay</p>
        <div className="flex items-center justify-center space-x-2 mt-4">
          {renderStars(propertyData.rating)}
          <span className="text-xl font-semibold">{propertyData.rating} ({propertyData.reviews} reviews)</span>
        </div>
        <button 
          onClick={() => setCurrentPage('home')}
          className="mt-4 text-blue-600 hover:text-blue-700 font-medium flex items-center space-x-1 mx-auto"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>
      </div>

      <div className="max-w-4xl mx-auto space-y-6">
        {reviews.map((review, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex items-start space-x-4">
              <img 
                src={review.avatar} 
                alt={review.name} 
                className="w-12 h-12 rounded-full"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-gray-900">{review.name}</h3>
                    <p className="text-gray-600 text-sm">{review.date}</p>
                  </div>
                  <div className="flex">{renderStars(review.rating)}</div>
                </div>
                <p className="text-gray-700">{review.comment}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );

  const ContactPage = () => (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Ready to Book?</h1>
          <p className="text-gray-600 text-lg">Contact us to check availability and make your reservation</p>
          <button 
            onClick={() => setCurrentPage('home')}
            className="mt-4 text-blue-600 hover:text-blue-700 font-medium flex items-center space-x-1 mx-auto"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
        </div>
        
        <div className="bg-blue-50 rounded-2xl p-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <Phone className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">Call Us</h3>
              <p className="text-gray-700">{contactInfo.phone}</p>
            </div>
            <div className="text-center">
              <Mail className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">Email</h3>
              <p className="text-gray-700">{contactInfo.email}</p>
            </div>
            <div className="text-center">
              <MapPin className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">Location</h3>
              <p className="text-gray-700 text-sm">{contactInfo.address}</p>
            </div>
          </div>
          <div className="mt-8 text-center">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors inline-flex items-center">
              <Calendar className="w-5 h-5 mr-2" />
              Check Availability & Book Now
            </button>
          </div>
        </div>
      </div>
    </main>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'gallery' && <GalleryPage />}
      {currentPage === 'attractions' && <AttractionsPage />}
      {currentPage === 'reviews' && <ReviewsPage />}
      {currentPage === 'contact' && <ContactPage />}
      
      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2025 {propertyData.name}. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;