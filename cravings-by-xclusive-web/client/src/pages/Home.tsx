import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapView } from "@/components/Map";
import {
  MapPin,
  Phone,
  Clock,
  Instagram,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

const HERO_IMAGE =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663716905953/6jKUhpshcnUBMWeiWRq2f5/hero-background-AfUW9R9ATds9Rh4Trg8Huj.webp";

const MENU_IMAGES = {
  breakfast:
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663716905953/6jKUhpshcnUBMWeiWRq2f5/breakfast-showcase-D9VdYoXyTfiXTCWGHUwEAE.webp",
  lunch: "https://d2xsxph8kpxj0f.cloudfront.net/310519663716905953/6jKUhpshcnUBMWeiWRq2f5/lunch-showcase-CQEsHAk9oGYpAguj6F8SFj.webp",
  dinner:
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663716905953/6jKUhpshcnUBMWeiWRq2f5/dinner-showcase-KPCFddrwpMazqxWPQ6B7ib.webp",
  smallChops:
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663716905953/6jKUhpshcnUBMWeiWRq2f5/small-chops-showcase-RwN72qLVeX6JxwnmMHMzgp.webp",
};

const MENU_DATA = {
  breakfast: [
    { name: "Pancakes with Honey", price: "₦2,500" },
    { name: "Scrambled Eggs & Bacon", price: "₦2,800" },
    { name: "Jollof Rice & Chicken", price: "₦3,200" },
    { name: "Nigerian Breakfast Combo", price: "₦4,500" },
  ],
  lunch: [
    { name: "Fried Rice & Grilled Chicken", price: "₦3,500" },
    { name: "Jollof Rice with Beef", price: "₦3,800" },
    { name: "White Rice & Pepper Soup", price: "₦3,200" },
    { name: "Lunch Combo Platter", price: "₦5,000" },
  ],
  dinner: [
    { name: "Pepper Soup with Beef", price: "₦4,500" },
    { name: "Grilled Fish & Rice", price: "₦5,500" },
    { name: "Suya with Plantain", price: "₦4,200" },
    { name: "Premium Dinner Set", price: "₦6,500" },
  ],
  smallChops: [
    { name: "Spring Rolls (6 pcs)", price: "₦1,500" },
    { name: "Meat Pies (4 pcs)", price: "₦1,800" },
    { name: "Puff-Puff (10 pcs)", price: "₦1,200" },
    { name: "Chicken Wings (1 lb)", price: "₦2,500" },
  ],
  catering: [
    { name: "Corporate Event Package", price: "From ₦50,000" },
    { name: "Wedding Catering", price: "From ₦100,000" },
    { name: "Birthday Party Package", price: "From ₦30,000" },
    { name: "Outdoor Party Setup", price: "From ₦40,000" },
  ],
};

const TESTIMONIALS = [
  {
    name: "Chioma O.",
    rating: 5,
    text: "The food is absolutely delicious! Fresh ingredients and amazing flavors. Highly recommended!",
  },
  {
    name: "Tunde A.",
    rating: 5,
    text: "Best catering service in Ajah. They made our corporate event unforgettable.",
  },
  {
    name: "Zainab M.",
    rating: 4.5,
    text: "Consistently great food and excellent customer service. Will order again!",
  },
];

const CATERING_SERVICES = [
  {
    title: "Corporate Events",
    description: "Professional catering for your business functions and meetings",
  },
  {
    title: "Weddings",
    description: "Elegant dining experiences for your special day",
  },
  {
    title: "Birthdays",
    description: "Memorable celebrations with delicious food",
  },
  {
    title: "Outdoor Parties",
    description: "Complete party solutions with setup and service",
  },
  {
    title: "Food Trays",
    description: "Convenient meal trays for offices and events",
  },
  {
    title: "Packed Meals",
    description: "Ready-to-go meals for busy individuals",
  },
];

export default function Home() {
  const [activeMenu, setActiveMenu] = useState<
    "breakfast" | "lunch" | "dinner" | "smallChops" | "catering"
  >("breakfast");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mapRef = useRef<google.maps.Map | null>(null);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const whatsappLink =
    "https://wa.me/2348139153052?text=Hello%20Cravings%20By%20Xclusive!%20I%20would%20like%20to%20place%20an%20order.";

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-black/95 text-white z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-amber-500">Cravings</h1>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <button
                onClick={() => scrollToSection("menu")}
                className="hover:text-amber-500 transition"
              >
                Menu
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="hover:text-amber-500 transition"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("catering")}
                className="hover:text-amber-500 transition"
              >
                Catering
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="hover:text-amber-500 transition"
              >
                Contact
              </button>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-amber-500 text-black px-6 py-2 rounded-lg font-semibold hover:bg-amber-600 transition"
              >
                Order Now
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-2">
              <button
                onClick={() => scrollToSection("menu")}
                className="block w-full text-left px-4 py-2 hover:bg-amber-500 hover:text-black transition"
              >
                Menu
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="block w-full text-left px-4 py-2 hover:bg-amber-500 hover:text-black transition"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("catering")}
                className="block w-full text-left px-4 py-2 hover:bg-amber-500 hover:text-black transition"
              >
                Catering
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="block w-full text-left px-4 py-2 hover:bg-amber-500 hover:text-black transition"
              >
                Contact
              </button>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center bg-amber-500 text-black px-4 py-2 rounded font-semibold hover:bg-amber-600 transition"
              >
                Order Now
              </a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen pt-16 flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('${HERO_IMAGE}')`,
          }}
        />
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 text-center text-white px-4 max-w-2xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 text-amber-500">
            Cravings By Xclusive
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-100">
            Authentic Nigerian Cuisine, Crafted with Passion
          </p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-amber-500 text-black px-8 py-4 rounded-lg font-bold text-lg hover:bg-amber-600 transition transform hover:scale-105"
          >
            Order on WhatsApp
          </a>
          <div className="mt-12 flex justify-center">
            <ChevronDown
              size={32}
              className="animate-bounce text-amber-500"
            />
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-black">
            Our Menu
          </h2>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {(
              [
                "breakfast",
                "lunch",
                "dinner",
                "smallChops",
                "catering",
              ] as const
            ).map((category) => (
              <button
                key={category}
                onClick={() => setActiveMenu(category)}
                className={`px-6 py-2 rounded-lg font-semibold transition ${
                  activeMenu === category
                    ? "bg-amber-500 text-black"
                    : "bg-white text-black border-2 border-amber-500 hover:bg-amber-50"
                }`}
              >
                {category === "smallChops"
                  ? "Small Chops"
                  : category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>

          {/* Menu Items Grid */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              {MENU_DATA[activeMenu].map((item, index) => (
                <Card
                  key={index}
                  className="p-4 hover:shadow-lg transition border-l-4 border-l-amber-500"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-lg text-black">
                        {item.name}
                      </h3>
                    </div>
                    <span className="text-amber-600 font-bold text-lg">
                      {item.price}
                    </span>
                  </div>
                </Card>
              ))}
            </div>

            {/* Menu Image */}
            <div className="hidden md:block">
              <img
                src={MENU_IMAGES[activeMenu as keyof typeof MENU_IMAGES]}
                alt={activeMenu}
                className="rounded-lg shadow-xl w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-black">About Us</h2>
              <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                Welcome to Cravings By Xclusive, where authentic Nigerian
                flavors meet modern culinary excellence. Since our opening, we
                have been committed to delivering the finest food experiences,
                using only the freshest ingredients and time-honored recipes.
              </p>
              <p className="text-gray-700 text-lg mb-8 leading-relaxed">
                Whether you're craving a quick breakfast, a satisfying lunch, or
                planning a special event, we're here to exceed your
                expectations. Our passion for food and dedication to service
                makes every meal memorable.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <MapPin className="text-amber-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-black">Location</h3>
                    <p className="text-gray-600">
                      Abraham Adesanya Estate, Street V5, Ajah, Lekki 101245,
                      Lagos
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="text-amber-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-black">Operating Hours</h3>
                    <p className="text-gray-600">
                      Monday – Sunday: 7:00 AM – 2:00 AM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">Why Choose Us?</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-xl">✓</span>
                    <span>Fresh, high-quality ingredients daily</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-xl">✓</span>
                    <span>Authentic Nigerian recipes and flavors</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-xl">✓</span>
                    <span>Professional catering for all occasions</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-xl">✓</span>
                    <span>Fast delivery and excellent service</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-xl">✓</span>
                    <span>Open 7am–2am daily for your convenience</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catering Section */}
      <section id="catering" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-black">
            Catering & Events
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {CATERING_SERVICES.map((service, index) => (
              <Card
                key={index}
                className="p-6 hover:shadow-xl transition border-t-4 border-t-amber-500"
              >
                <h3 className="text-xl font-bold text-black mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600">{service.description}</p>
              </Card>
            ))}
          </div>

          <div className="bg-black text-white rounded-lg p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">
              Let's Make Your Event Unforgettable
            </h3>
            <p className="text-gray-300 mb-6">
              Contact us today to discuss your catering needs and get a custom
              quote
            </p>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-amber-500 text-black px-8 py-3 rounded-lg font-bold hover:bg-amber-600 transition"
            >
              Inquire About Catering
            </a>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-black">
            Food Gallery
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <img
              src={MENU_IMAGES.breakfast}
              alt="Breakfast"
              className="rounded-lg shadow-lg h-80 w-full object-cover hover:shadow-xl transition"
            />
            <img
              src={MENU_IMAGES.lunch}
              alt="Lunch"
              className="rounded-lg shadow-lg h-80 w-full object-cover hover:shadow-xl transition"
            />
            <img
              src={MENU_IMAGES.dinner}
              alt="Dinner"
              className="rounded-lg shadow-lg h-80 w-full object-cover hover:shadow-xl transition"
            />
            <img
              src={MENU_IMAGES.smallChops}
              alt="Small Chops"
              className="rounded-lg shadow-lg h-80 w-full object-cover hover:shadow-xl transition"
            />
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-black">
            Customer Reviews
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={
                        i < Math.floor(testimonial.rating)
                          ? "text-amber-500"
                          : "text-gray-300"
                      }
                    >
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">
                  "{testimonial.text}"
                </p>
                <p className="font-semibold text-black">— {testimonial.name}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-black">
            Get in Touch
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex gap-4">
                <Phone className="text-amber-500 flex-shrink-0" size={24} />
                <div>
                  <h3 className="font-semibold text-black mb-2">Phone</h3>
                  <p className="text-gray-600">+234 813 915 3052</p>
                  <p className="text-gray-600">0901 508 5345</p>
                </div>
              </div>

              <div className="flex gap-4">
                <MapPin className="text-amber-500 flex-shrink-0" size={24} />
                <div>
                  <h3 className="font-semibold text-black mb-2">Location</h3>
                  <p className="text-gray-600">
                    Abraham Adesanya Estate, Street V5, Ajah, Lekki 101245,
                    Lagos
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock className="text-amber-500 flex-shrink-0" size={24} />
                <div>
                  <h3 className="font-semibold text-black mb-2">Hours</h3>
                  <p className="text-gray-600">Monday – Sunday</p>
                  <p className="text-gray-600">7:00 AM – 2:00 AM</p>
                </div>
              </div>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition"
              >
                Chat on WhatsApp
              </a>
            </div>

            {/* Embedded Google Map */}
            <MapView
              initialCenter={{ lat: 6.4969, lng: 3.5833 }}
              initialZoom={16}
              className="rounded-lg h-96"
              onMapReady={(map) => {
                mapRef.current = map;
                // Add marker for the restaurant location
                if (window.google?.maps?.marker?.AdvancedMarkerElement) {
                  new google.maps.marker.AdvancedMarkerElement({
                    map,
                    position: { lat: 6.4969, lng: 3.5833 },
                    title: "Cravings By Xclusive",
                  });
                }
              }}
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold text-amber-500 mb-4">Cravings</h3>
              <p className="text-gray-400">
                Authentic Nigerian cuisine, crafted with passion
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <button
                    onClick={() => scrollToSection("menu")}
                    className="hover:text-amber-500 transition"
                  >
                    Menu
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("about")}
                    className="hover:text-amber-500 transition"
                  >
                    About
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("catering")}
                    className="hover:text-amber-500 transition"
                  >
                    Catering
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>+234 813 915 3052</li>
                <li>0901 508 5345</li>
                <li>Abraham Adesanya Estate, Ajah</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Follow Us</h4>
              <a
                href="https://instagram.com/cravingsbyxclusive"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-gray-400 hover:text-amber-500 transition"
              >
                <Instagram size={20} />
                <span>@cravingsbyxclusive</span>
              </a>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>
              &copy; 2026 Cravings By Xclusive. All rights reserved. | Open
              Monday–Sunday, 7am–2am
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
