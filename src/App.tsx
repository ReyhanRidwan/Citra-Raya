/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { 
  Leaf, 
  Palmtree, 
  BrickWall, 
  Sprout, 
  Droplets, 
  Fence, 
  MessageSquare, 
  Wallet, 
  Users, 
  Clock, 
  Instagram, 
  ChevronLeft, 
  ChevronRight,
  Menu,
  X,
  Phone
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import useEmblaCarousel from 'embla-carousel-react';
import { cn } from '@/src/lib/utils';
import { 
  BUSINESS_NAME, 
  WHATSAPP_NUMBER, 
  INSTAGRAM_URL, 
  HERO_SLIDES, 
  SERVICES, 
  PORTFOLIO, 
  USPs, 
  TESTIMONIALS, 
  WORKFLOW 
} from './constants';

const IconMap: Record<string, any> = {
  Leaf, Palmtree, BrickWall, Sprout, Droplets, Fence, MessageSquare, Wallet, Users, Clock
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('Semua');
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 30 });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    
    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 6000);
    
    return () => clearInterval(interval);
  }, [emblaApi, onSelect]);

  const filteredPortfolio = activeFilter === 'Semua' 
    ? PORTFOLIO 
    : PORTFOLIO.filter(item => item.category === activeFilter);

  const categories = ['Semua', ...Array.from(new Set(PORTFOLIO.map(item => item.category)))];

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white selection:bg-primary selection:text-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-bottom border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollTo('hero')}>
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <Leaf className="text-white w-6 h-6" />
              </div>
              <span className="font-serif font-bold text-xl tracking-tight text-primary hidden sm:block">
                {BUSINESS_NAME}
              </span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              {['Tentang', 'Layanan', 'Portfolio', 'Kontak'].map((item) => (
                <button 
                  key={item}
                  onClick={() => scrollTo(item.toLowerCase())}
                  className="text-sm font-medium text-gray-600 hover:text-primary transition-colors"
                >
                  {item}
                </button>
              ))}
              <a 
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="bg-primary text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-accent transition-all shadow-lg shadow-primary/20 flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                Konsultasi Gratis
              </a>
            </div>

            <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden bg-white border-t border-gray-100 px-4 py-6 flex flex-col gap-4"
            >
              {['Tentang', 'Layanan', 'Portfolio', 'Kontak'].map((item) => (
                <button 
                  key={item}
                  onClick={() => scrollTo(item.toLowerCase())}
                  className="text-lg font-medium text-gray-600 text-left"
                >
                  {item}
                </button>
              ))}
              <a 
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                className="bg-primary text-white px-6 py-3 rounded-xl text-center font-semibold"
              >
                Chat WhatsApp
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative h-screen overflow-hidden pt-20">
        <div className="embla h-full" ref={emblaRef}>
          <div className="embla__container h-full flex">
            {HERO_SLIDES.map((slide, index) => (
              <div key={index} className="embla__slide relative flex-[0_0_100%] min-w-0 h-full">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-[6000ms] ease-linear scale-110"
                  style={{ backgroundImage: `url(${slide.image})` }}
                >
                  <div className="absolute inset-0 bg-black/40" />
                </div>
                
                <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
                  {/* Left column empty as requested */}
                  <div className="hidden lg:block lg:w-1/2" />
                  
                  {/* Right column with text */}
                  <motion.div 
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="w-full lg:w-1/2 text-center lg:text-left lg:pl-12"
                  >
                    <span className="inline-block text-secondary font-medium tracking-widest uppercase text-xs mb-4 bg-primary/30 backdrop-blur-sm px-3 py-1 rounded">
                      {slide.subtitle}
                    </span>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-[1.1]">
                      {slide.heading}
                    </h1>
                    <p className="text-lg text-gray-200 mb-10 max-w-lg mx-auto lg:mx-0 font-light">
                      {slide.description}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                      <button 
                        onClick={() => scrollTo('layanan')}
                        className="bg-white text-primary px-8 py-4 rounded-full font-bold hover:bg-secondary transition-all transform hover:scale-105 shadow-xl"
                      >
                        Lihat Layanan
                      </button>
                      <a 
                        href={`https://wa.me/${WHATSAPP_NUMBER}`}
                        className="bg-primary text-white px-8 py-4 rounded-full font-bold hover:bg-accent transition-all transform hover:scale-105 shadow-xl flex items-center justify-center gap-2"
                      >
                        <Phone className="w-5 h-5" />
                        Hubungi Kami
                      </a>
                    </div>
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Slider Controls */}
        <div className="absolute bottom-10 left-0 right-0 z-10 flex justify-center items-center gap-6">
          <button 
            onClick={() => emblaApi?.scrollPrev()}
            className="p-3 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20 transition-all border border-white/20"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="flex gap-2">
            {HERO_SLIDES.map((_, i) => (
              <button 
                key={i}
                onClick={() => emblaApi?.scrollTo(i)}
                className={cn(
                  "w-2.5 h-2.5 rounded-full transition-all duration-300",
                  selectedIndex === i ? "bg-white w-8" : "bg-white/40"
                )}
              />
            ))}
          </div>
          <button 
            onClick={() => emblaApi?.scrollNext()}
            className="p-3 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20 transition-all border border-white/20"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </section>

      {/* Tentang Kami */}
      <section id="tentang" className="py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://instagram.fcgk33-1.fna.fbcdn.net/v/t1.15752-9/657762933_1420976045996876_5059208154390473513_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=101&ccb=7-5&_nc_sid=fc17b8&efg=eyJxZV9ncm91cHMiOlsiaWdkX2Jlc3RfZWZmb3J0X2ltYWdlOnRlc3QiXX0%3D&_nc_ohc=O6tSPjPnyDoQ7kNvwH16T7I&_nc_oc=AdpGZutdkhBO1X8ULfDbeJqJHoMBkqUV3Q854IqfEIOOycw3co2f74W7zvGPPNtzh580WI95fvj1KTApetXfLzqh&_nc_zt=23&_nc_ht=instagram.fcgk33-1.fna&_nc_ss=7a3a8&oh=03_Q7cD5AGfORrlpbuslnilOZTEdSqMO_V0zw72eOlQTQJjXpK0pQ&oe=69FB3AEC" 
                  alt="Tentang Kami"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-3xl shadow-xl hidden md:block max-w-xs border border-gray-100">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Clock className="text-primary w-6 h-6" />
                  </div>
                  <span className="font-bold text-2xl text-primary">10+ Tahun</span>
                </div>
                <p className="text-sm text-gray-600 font-medium">Pengalaman dalam menciptakan keindahan landscape taman.</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Tentang Kami</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-8 leading-tight">
                Ahli Landscape & Desain Taman Profesional
              </h2>
              <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
                <p>
                  Citra Raya Garden Official adalah mitra terpercaya Anda dalam menciptakan ruang terbuka hijau yang estetis dan fungsional. Kami bergerak di bidang jasa desain, pembuatan, hingga perawatan taman secara menyeluruh.
                </p>
                <p>
                  Dengan tim profesional yang berpengalaman, kami berkomitmen memberikan hasil pengerjaan yang rapi, tepat waktu, dan dapat disesuaikan (custom) sepenuhnya dengan kebutuhan serta budget klien.
                </p>
                <ul className="grid sm:grid-cols-2 gap-4 pt-4">
                  {['Jasa Desain Taman', 'Pembuatan Taman', 'Perawatan Taman', 'Custom Landscape'].map((item) => (
                    <li key={item} className="flex items-center gap-3 font-semibold text-gray-800">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Layanan Kami */}
      <section id="layanan" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Layanan Kami</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">Solusi Taman Lengkap</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">Berbagai pilihan layanan landscape untuk mempercantik hunian dan lingkungan Anda.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => {
              const Icon = IconMap[service.icon];
              return (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500"
                >
                  <div className="h-64 overflow-hidden relative">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 right-4 w-12 h-12 bg-white/90 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-lg">
                      <Icon className="text-primary w-6 h-6" />
                    </div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-serif font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Portfolio</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900">Proyek Terbaru Kami</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button 
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={cn(
                    "px-4 py-2 rounded-full text-xs font-bold transition-all border",
                    activeFilter === cat 
                      ? "bg-primary text-white border-primary shadow-lg shadow-primary/20" 
                      : "bg-white text-gray-600 border-gray-200 hover:border-primary hover:text-primary"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <motion.div 
            layout
            className="masonry-grid"
          >
            <AnimatePresence mode="popLayout">
              {filteredPortfolio.map((item, index) => (
                <motion.div 
                  key={index}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="relative group rounded-2xl overflow-hidden aspect-[4/3] shadow-lg"
                >
                  <img 
                    src={item.image} 
                    alt={item.category}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end p-6">
                    <div>
                      <span className="text-secondary text-xs font-bold uppercase tracking-widest mb-1 block">
                        {item.category}
                      </span>
                      <h4 className="text-white font-serif text-xl font-bold">Project Landscape</h4>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Keunggulan (USP) */}
      <section className="py-24 bg-primary text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Mengapa Memilih Kami?</h2>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg">Keunggulan yang membuat kami dipercaya oleh ratusan klien di Jabodetabek.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {USPs.map((usp, index) => {
              const Icon = IconMap[usp.icon];
              return (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/10 hover:bg-white/20 transition-all text-center"
                >
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Icon className="w-8 h-8 text-secondary" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{usp.title}</h3>
                  <p className="text-primary-foreground/70 text-sm">Layanan profesional dengan standar kualitas tinggi.</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimoni */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Testimoni</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">Apa Kata Klien Kami</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testi, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-gray-50 p-8 rounded-3xl border border-gray-100 relative"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-4 h-4 bg-primary rounded-full" />
                  ))}
                </div>
                <p className="text-gray-600 italic mb-8 text-lg leading-relaxed">"{testi.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center font-bold text-primary">
                    {testi.name[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{testi.name}</h4>
                    <p className="text-sm text-gray-500">{testi.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Cara Kerja */}
      <section className="py-24 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Proses</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">Cara Kami Bekerja</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">Langkah-langkah profesional untuk hasil taman yang maksimal.</p>
          </div>

          <div className="relative">
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-primary/20 -translate-y-1/2 z-0" />
            <div className="grid lg:grid-cols-5 gap-8 relative z-10">
              {WORKFLOW.map((step, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold shadow-xl border-4 border-white">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="kontak" className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-primary rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-primary/30"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8">Wujudkan Taman Impian Anda Sekarang</h2>
              <p className="text-xl text-primary-foreground/80 mb-12 max-w-2xl mx-auto">
                Konsultasikan kebutuhan landscape Anda dengan tim ahli kami secara gratis.
              </p>
              <a 
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-4 bg-white text-primary px-10 py-5 rounded-full text-xl font-bold hover:bg-secondary transition-all transform hover:scale-105 shadow-2xl"
              >
                <Phone className="w-6 h-6" />
                Chat via WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 lg:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <Leaf className="text-white w-6 h-6" />
                </div>
                <span className="font-serif font-bold text-xl tracking-tight">
                  {BUSINESS_NAME}
                </span>
              </div>
              <p className="text-gray-400 leading-relaxed mb-6">
                Jasa landscape taman profesional dengan pengalaman lebih dari 10 tahun melayani wilayah Jabodetabek.
              </p>
              <div className="flex gap-4">
                <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Layanan</h4>
              <ul className="space-y-4 text-gray-400">
                {['Taman Minimalis', 'Taman Tropis', 'Taman Kering', 'Vertical Garden', 'Kolam Hias'].map(item => (
                  <li key={item} className="hover:text-primary transition-colors cursor-pointer">{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Kontak</h4>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-primary shrink-0" />
                  <span>+{WHATSAPP_NUMBER}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Instagram className="w-5 h-5 text-primary shrink-0" />
                  <span>@citra_raya_garden_official</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Lokasi Layanan</h4>
              <p className="text-gray-400 leading-relaxed">
                Melayani seluruh wilayah Jabodetabek (Jakarta, Bogor, Depok, Tangerang, Bekasi) dan sekitarnya.
              </p>
            </div>
          </div>

          <div className="border-t border-white/5 pt-10 text-center text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a 
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all group"
      >
        <Phone className="w-7 h-7" />
        <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-gray-900 px-4 py-2 rounded-xl text-sm font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-all whitespace-nowrap pointer-events-none">
          Konsultasi Gratis!
        </span>
      </a>
    </div>
  );
}
