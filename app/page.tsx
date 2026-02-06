"use client";

import { motion } from "framer-motion";
import {
  Instagram,
  Sparkles,
  Award,
  Heart,
  Star,
  GraduationCap,
  MapPin,
  Phone,
  Map,
  Navigation,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { ThemeToggle } from "./components/ThemeToggle";
import { SparkleEffect } from "./components/SparkleEffect";

export default function Home() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const services = [
    {
      name: "مانیکور تخصصی",
      icon: "💅",
      description: "مراقبت حرفه‌ای و تخصصی از ناخن‌ها",
    },
    {
      name: "پدیکور حرفه‌ای",
      icon: "🦶",
      description: "مراقبت‌های درمانی کف پا",
    },
    {
      name: "کاشت و ترمیم",
      icon: "💎",
      description: "کاشت و ترمیم با مواد درجه یک",
    },
    {
      name: "طراحی‌های ظریف و مدرن",
      icon: "🎨",
      description: "طراحی‌های خلاقانه و منحصر به فرد",
    },
    {
      name: "دیزاین VIP و مناسبتی",
      icon: "✨",
      description: "طراحی‌های ویژه برای مناسبت‌های خاص",
    },
    {
      name: "مراقبت‌های درمانی",
      icon: "💆",
      description: "درمان و مراقبت تخصصی کف پا",
    },
  ];

  // Your actual nail art images
  const nailImages = [
    "photo_1_2025-11-07_00-13-14.jpg",
    "photo_2_2025-11-07_00-13-14.jpg",
    "photo_3_2025-11-07_00-13-14.jpg",
    "photo_4_2025-11-07_00-13-14.jpg",
    "photo_5_2025-11-07_00-13-14.jpg",
    "photo_6_2025-11-07_00-13-14.jpg",
    "photo_7_2025-11-07_00-13-14.jpg",
    "photo_8_2025-11-07_00-13-14.jpg",
    "photo_9_2025-11-07_00-13-14.jpg",
    "photo_10_2025-11-07_00-13-14.jpg",
    "photo_11_2025-11-07_00-13-14.jpg",
    "photo_12_2025-11-07_00-13-14.jpg",
    "photo_13_2025-11-07_00-13-14.jpg",
    "photo_14_2025-11-07_00-13-14.jpg",
    "photo_15_2025-11-07_00-13-14.jpg",
    "photo_16_2025-11-07_00-13-14.jpg",
    "photo_17_2025-11-07_00-13-14.jpg",
    "photo_18_2025-11-07_00-13-14.jpg",
    "photo_19_2025-11-07_00-13-14.jpg",
    "photo_20_2025-11-07_00-13-14.jpg",
    "photo_21_2025-11-07_00-13-14.jpg",
    "photo_22_2025-11-07_00-13-14.jpg",
    "photo_1_2025-11-07_00-13-50.jpg",
    "photo_2_2025-11-07_00-13-50.jpg",
    "photo_3_2025-11-07_00-13-50.jpg",
    "photo_4_2025-11-07_00-13-50.jpg",
  ];

  // Your pedicure images
  const pedicureImages = [
    "photo_1_2025-11-07_00-18-34.jpg",
    "photo_2_2025-11-07_00-18-34.jpg",
    "photo_3_2025-11-07_00-18-34.jpg",
    "photo_4_2025-11-07_00-18-34.jpg",
    "photo_5_2025-11-07_00-18-34.jpg",
    "photo_6_2025-11-07_00-18-34.jpg",
    "photo_7_2025-11-07_00-18-34.jpg",
    "photo_8_2025-11-07_00-18-34.jpg",
    "photo_9_2025-11-07_00-18-34.jpg",
    "photo_10_2025-11-07_00-18-34.jpg",
    "photo_11_2025-11-07_00-18-34.jpg",
  ];

  // Your education/teaching images
  const educationImages = [
    "photo_1_2025-11-07_00-21-36.jpg",
    "photo_2_2025-11-07_00-21-36.jpg",
    "photo_3_2025-11-07_00-21-36.jpg",
  ];

  const portfolio = nailImages.map((image, index) => ({
    id: index + 1,
    image: `/nails/${image}`,
    alt: `نمونه کار طراحی ناخن ${index + 1}`,
  }));

  const pedicurePortfolio = pedicureImages.map((image, index) => ({
    id: index + 1,
    image: `/pedicure/${image}`,
    alt: `نمونه کار پدیکور ${index + 1}`,
  }));

  const educationPortfolio = educationImages.map((image, index) => ({
    id: index + 1,
    image: `/education/${image}`,
    alt: `آموزش طراحی ناخن ${index + 1}`,
  }));

  return (
    <div
      className="min-h-screen bg-linear-to-br from-rose-50 via-white to-pink-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 transition-colors duration-300 relative"
      dir="rtl"
    >
      {/* Floating Sparkle Effect */}
      <SparkleEffect />

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md z-50 border-b border-rose-100 dark:border-gray-800 transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <motion.h1
            className="text-2xl font-playfair font-bold bg-linear-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent"
            whileHover={{ scale: 1.05 }}
          >
            فیروزه صفاهانی
          </motion.h1>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <motion.a
              href="#contact"
              className="flex items-center gap-2 bg-linear-to-r from-rose-500 to-pink-600 text-white px-6 py-2 rounded-full font-inter font-medium"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Instagram size={20} />
              رزرو نوبت
            </motion.a>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="inline-flex items-center gap-2 bg-rose-100 dark:bg-rose-900/50 text-rose-700 dark:text-rose-300 px-4 py-2 rounded-full mb-6 font-inter"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Heart size={20} />
                خوش اومدی دوست من
              </motion.div>

              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-playfair font-bold mb-6 bg-linear-to-r from-rose-600 via-pink-600 to-purple-600 bg-clip-text text-transparent leading-tight">
                به دنیای زیبایی و مراقبت
                <br />
                <span className="text-3xl sm:text-4xl lg:text-5xl">
                  حرفه‌ای ناخن خوش آمدید
                </span>
              </h2>

              <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8 font-inter leading-relaxed">
                اینجا جایی‌ست که هنر، دقت و استانداردهای جهانی کنار هم قرار
                می‌گیرند تا شما تجربه‌ای متفاوت از خدمات ناخن داشته باشید.
              </p>
              <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-12 font-inter">
                با سال‌ها تجربه و به‌روزترین تکنیک‌ها، ما مجموعه‌ای کامل از
                خدمات زیبایی و آموزشی را ارائه می‌دهیم.
              </p>

              <div className="flex flex-wrap gap-4 justify-center">
                <motion.a
                  href="#portfolio"
                  className="bg-linear-to-r from-rose-500 to-pink-600 text-white px-8 py-4 rounded-full font-inter font-semibold text-lg"
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 20px 40px rgba(244, 63, 94, 0.3)",
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  مشاهده نمونه کارها
                </motion.a>
                <motion.a
                  href="#services"
                  className="bg-white dark:bg-gray-800 border-2 border-rose-300 dark:border-rose-700 text-rose-600 dark:text-rose-400 px-8 py-4 rounded-full font-inter font-semibold text-lg"
                  whileHover={{ scale: 1.05, borderColor: "#e11d48" }}
                  whileTap={{ scale: 0.95 }}
                >
                  خدمات ما
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-linear-to-r from-rose-500 to-pink-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            {[
              { number: "۵۰۰+", label: "مشتری راضی", icon: Heart },
              { number: "۱۰۰۰+", label: "طراحی انجام شده", icon: Sparkles },
              { number: "۵+", label: "سال تجربه", icon: Award },
              { number: "۵.۰", label: "رتبه مشتریان", icon: Star },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <stat.icon className="mx-auto mb-2" size={32} />
                <div className="text-4xl font-bold font-playfair mb-2">
                  {stat.number}
                </div>
                <div className="text-rose-100 font-inter">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-playfair font-bold mb-4 bg-linear-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
              نمونه کارهای من
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 font-inter">
              مجموعه‌ای از طراحی‌های زیبا و خلاقانه ناخن
            </p>
          </motion.div>

          {/* Image Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {portfolio.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="relative group cursor-pointer"
                onClick={() => setSelectedImage(item.image)}
              >
                <div className="relative aspect-square rounded-xl overflow-hidden bg-gray-200 dark:bg-gray-800 shadow-lg hover:shadow-2xl transition-all duration-300">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileHover={{ opacity: 1, scale: 1 }}
                      className="text-white text-sm font-inter font-semibold bg-rose-500/90 backdrop-blur-sm px-4 py-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      مشاهده
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-600 dark:text-gray-300 font-inter mb-4">
              🌟 نمونه کارهای بیشتر را در اینستاگرام ببینید
            </p>
            <motion.a
              href="https://instagram.com/Firouzeh_pedicure_nail"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-rose-600 dark:text-rose-400 hover:text-rose-700 dark:hover:text-rose-300 font-semibold"
              whileHover={{ scale: 1.05 }}
            >
              <Instagram size={20} />
              @Firouzeh_pedicure_nail
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Pedicure Section */}
      <section
        id="pedicure"
        className="py-20 bg-linear-to-br from-purple-50 via-white to-rose-50 dark:from-gray-900 dark:via-purple-950/30 dark:to-gray-900"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="inline-block mb-4"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-6xl">🦶✨</span>
            </motion.div>
            <h2 className="text-5xl font-playfair font-bold mb-4 bg-linear-to-r from-purple-600 to-rose-600 bg-clip-text text-transparent">
              خدمات پدیکور حرفه‌ای
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 font-inter">
              مراقبت تخصصی و زیبایی پاها با بهترین کیفیت
            </p>
          </motion.div>

          {/* Pedicure Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {pedicurePortfolio.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="relative group cursor-pointer"
                onClick={() => setSelectedImage(item.image)}
              >
                <div className="relative aspect-square rounded-xl overflow-hidden bg-gray-200 dark:bg-gray-800 shadow-lg hover:shadow-2xl transition-all duration-300">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileHover={{ opacity: 1, scale: 1 }}
                      className="text-white text-sm font-inter font-semibold bg-purple-500/90 backdrop-blur-sm px-4 py-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      مشاهده
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-600 dark:text-gray-300 font-inter mb-4">
              💜 نمونه کارهای بیشتر پدیکور در اینستاگرام
            </p>
            <motion.a
              href="https://instagram.com/Firouzeh_pedicure_nail"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-semibold"
              whileHover={{ scale: 1.05 }}
            >
              <Instagram size={20} />
              @Firouzeh_pedicure_nail
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Education Section */}
      <section
        id="education"
        className="py-20 bg-linear-to-br from-amber-50 via-white to-orange-50 dark:from-gray-900 dark:via-amber-950/20 dark:to-gray-900"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="inline-block mb-4"
              whileHover={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ duration: 0.5 }}
            >
              <GraduationCap size={64} className="text-amber-600" />
            </motion.div>
            <h2 className="text-5xl font-playfair font-bold mb-4 bg-linear-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
              آموزش‌های تخصصی
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 font-inter max-w-3xl mx-auto">
              آموزش حرفه‌ای همراه با پشتیبانی، رفع اشکال و ارائه‌ی تمام نکات
              کاربردی مخصوص بازار کار
            </p>
          </motion.div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border-t-4 border-amber-500"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="text-4xl mb-4">💅</div>
              <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-2">
                آموزش مانیکور و پدیکور
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                آموزش مانیکور و پدیکور حرفه‌ای
              </p>
            </motion.div>

            <motion.div
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border-t-4 border-orange-500"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="text-4xl mb-4">💎</div>
              <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-2">
                آموزش کاشت
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                ژل‌پولیش، لمینیت و استحکام‌سازی و نحوه‌ی ترمیم آن‌ها
              </p>
            </motion.div>

            <motion.div
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border-t-4 border-rose-500"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <div className="text-4xl mb-4">✨</div>
              <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-2">
                اصلاح فرم ناخن
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                اصلاح فرم و رفع ایراد ناخن
              </p>
            </motion.div>

            <motion.div
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border-t-4 border-purple-500"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <div className="text-4xl mb-4">🌟</div>
              <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-2">
                پشتیبانی و رفع اشکال
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                همراه با ارائه‌ی تمام نکات کاربردی مخصوص بازار کار
              </p>
            </motion.div>
          </div>

          {/* Education Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {educationPortfolio.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative group cursor-pointer"
                onClick={() => setSelectedImage(item.image)}
              >
                <div className="relative aspect-4/3 rounded-2xl overflow-hidden bg-gray-200 dark:bg-gray-800 shadow-lg hover:shadow-2xl transition-all duration-300">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileHover={{ opacity: 1, scale: 1 }}
                      className="text-white text-sm font-inter font-semibold bg-amber-500/90 backdrop-blur-sm px-4 py-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      مشاهده
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="text-center bg-linear-to-r from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30 rounded-2xl p-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">
              🌟 علاقه‌مند به یادگیری هنر طراحی ناخن هستید؟
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-6 text-lg">
              برای اطلاعات بیشتر درباره دوره‌های آموزشی با ما در ارتباط باشید
            </p>
            <motion.a
              href="https://instagram.com/Firouzeh_pedicure_nail"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-linear-to-r from-amber-600 to-orange-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Instagram size={20} />
              تماس از طریق اینستاگرام
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
            className="relative max-w-4xl max-h-[90vh] w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-rose-400 text-4xl font-bold transition-colors"
            >
              ✕
            </button>
            <div className="relative w-full h-[80vh]">
              <Image
                src={selectedImage}
                alt="نمایش بزرگ نمونه کار"
                fill
                className="object-contain rounded-lg"
                sizes="90vw"
              />
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Services Section */}
      <section
        id="services"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-br from-white to-rose-50 dark:from-gray-900 dark:to-rose-950/20"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-playfair font-bold mb-4 bg-linear-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
              خدمات ارائه شده
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 font-inter">
              مراقبت حرفه‌ای از ناخن متناسب با سبک شما
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-shadow border border-rose-100 dark:border-gray-700"
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-playfair font-bold mb-2 text-gray-800 dark:text-gray-100">
                  {service.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 font-inter">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-playfair font-bold mb-12 text-center bg-linear-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
              درباره من
            </h2>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Profile Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="flex justify-center"
              >
                <div className="relative w-80 h-80 rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src="/firouzeh-safahani.jpg"
                    alt="فیروزه صفاهانی"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </motion.div>

              {/* Text Content */}
              <div className="space-y-6">
                <p className="text-lg text-gray-700 dark:text-gray-300 font-inter leading-relaxed">
                  سلام، من{" "}
                  <span className="font-bold text-rose-600 dark:text-rose-400">
                    فیروزه
                  </span>
                  ‌ام. سال‌هاست توی دنیای ناخن کار می‌کنم و چیزی که همیشه برام
                  مهم بوده، اینه که هر کسی که پیشم میاد، هم نتیجه‌ی خوب بگیره هم
                  حال خوب.
                </p>
                <p className="text-lg text-gray-700 dark:text-gray-300 font-inter leading-relaxed">
                  راستش برای من کار فقط مانیکور و پدیکور و کاشت نیست… من دوست
                  دارم وقتی می‌شینی روی صندلی من، حس کنی یه جای امن و راحتی؛
                  جایی که می‌تونی حرف بزنی، بخندی، آروم بشی و یه انرژی قشنگ با
                  خودت ببری.
                </p>
                <p className="text-lg text-gray-700 dark:text-gray-300 font-inter leading-relaxed">
                  من باور دارم هر آدمی که وارد فضای من میشه، خاصه و باید
                  همون‌طور هم باهاش برخورد بشه.
                </p>
                <p className="text-lg text-gray-700 dark:text-gray-200 font-inter leading-relaxed bg-rose-50 dark:bg-rose-900/30 p-4 rounded-xl border-r-4 border-rose-400">
                  اگه اینجایی، بدون برای من فقط یک مشتری نیستی… یه آدم مهمی که
                  با دلِ خوش برات کار می‌کنم تا هم ناخنت قشنگ بشه، هم دلت. 💖
                </p>

                {/* Credentials */}
                <div className="bg-rose-50 dark:bg-gray-800 rounded-xl p-6 space-y-4 mt-8">
                  <div className="flex items-start gap-3">
                    <Award
                      className="text-rose-600 dark:text-rose-400 mt-1 shrink-0"
                      size={24}
                    />
                    <div>
                      <h3 className="font-bold text-gray-800 dark:text-gray-100 mb-1">
                        مدرک فنی حرفه‌ای
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        دارای گواهینامه معتبر فنی و حرفه‌ای در زمینه ناخن
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <GraduationCap
                      className="text-rose-600 dark:text-rose-400 mt-1 shrink-0"
                      size={24}
                    />
                    <div>
                      <h3 className="font-bold text-gray-800 dark:text-gray-100 mb-1">
                        مهارت آموزش
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        آموزش تخصصی هنر ناخن و تکنیک‌های پیشرفته
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-br from-rose-500 to-pink-600"
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-playfair font-bold mb-6 text-white">
              بیایید در ارتباط باشیم
            </h2>
            <p className="text-xl text-rose-100 mb-6 font-inter">
              ما باور داریم که زیبایی فقط یک نتیجه نیست؛ یک تجربه است.
            </p>
            <p className="text-xl text-rose-100 mb-12 font-inter">
              از شما دعوت می‌کنیم وارد این تجربه حرفه‌ای شوید ✨
            </p>

            <motion.a
              href="https://instagram.com/Firouzeh_pedicure_nail"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-white text-rose-600 px-10 py-5 rounded-full font-inter font-bold text-xl shadow-2xl"
              whileHover={{
                scale: 1.1,
                boxShadow: "0 25px 50px rgba(0, 0, 0, 0.25)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              <Instagram size={28} />
              دنبال کنید در اینستاگرام
            </motion.a>

            <motion.div
              className="mt-12 text-white/90 font-inter"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-6xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Contact Info Section */}
                  <div className="space-y-6">
                    {/* Address */}
                    <div className="text-right">
                      <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                        <MapPin size={24} />
                        آدرس سالن زیبایی
                      </h3>
                      <p className="text-rose-100 leading-relaxed mb-6 text-lg">
                        گیلان، لنگرود، جاده لیلاکوه، ابتدای بلوار دهگان، روبروی
                        مدرسه استعدادهای درخشان شهید بهشتی،جنب باغ تالار بید
                        مجنون، سالن زیبایی درسا
                      </p>
                    </div>

                    {/* Phone */}
                    <div className="text-right">
                      <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                        <Phone size={24} />
                        شماره تماس
                      </h3>
                      <div className="mb-6">
                        <a
                          href="tel:09372407436"
                          className="text-3xl font-bold text-white hover:text-rose-200 transition-colors block mb-2"
                        >
                          ۰۹۳۷۲۴۰۷۴۳۶
                        </a>
                        <p className="text-rose-200 text-lg">
                          برای رزرو نوبت تماس بگیرید
                        </p>
                      </div>

                      {/* Contact Buttons */}
                      <div className="flex flex-wrap gap-3 justify-end">
                        <motion.a
                          href="tel:09372407436"
                          className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-6 py-3 rounded-full font-semibold shadow-lg transition-all duration-300"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Phone size={20} />
                          تماس مستقیم
                        </motion.a>

                        <motion.a
                          href="https://maps.app.goo.gl/xBWS6aTeAuQUmbCo9?g_st=ipc"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white px-6 py-3 rounded-full font-semibold shadow-lg transition-all duration-300"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Navigation size={20} />
                          مسیریابی
                        </motion.a>
                      </div>
                    </div>

                    {/* Instagram */}
                    <div className="pt-6 border-t border-white/20 text-right">
                      <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                        <Star size={20} />
                        دنبال کنید
                      </h3>
                      <motion.a
                        href="https://instagram.com/Firouzeh_pedicure_nail"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg transition-all duration-300"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Instagram size={20} />
                        @Firouzeh_pedicure_nail
                      </motion.a>
                    </div>
                  </div>

                  {/* Map Section */}
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-white mb-4 flex items-center justify-center gap-2">
                      <Map size={24} />
                      موقعیت ما
                    </h3>
                    <div className="relative rounded-xl overflow-hidden shadow-2xl border-4 border-white/20">
                      <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3178.8498177473193!2d50.137363!3d37.1800399!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3f8ac90061fb06e3%3A0x36844007e1cf44c9!2z2LPYp9mE2YYg2LLbjNio2KfbjNuMINiv2LHYs9in!5e0!3m2!1sen!2s!4v1762464518108!5m2!1sen!2s"
                        width="100%"
                        height="350"
                        style={{ border: 0 }}
                        allowFullScreen={true}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="rounded-lg"
                      />
                      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/20 to-transparent"></div>
                    </div>
                    <p className="text-rose-200 text-sm mt-3">
                      کلیک کنید تا در برنامه نقشه باز شود
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-black text-white py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="font-playfair text-2xl mb-2">فیروزه صفاهانی</p>
          <p className="text-gray-400 font-inter mb-3">
            خدمات زیبایی و آموزش ناخن © ۱۴۰۴
          </p>
          <a
            href="https://instagram.com/Firouzeh_pedicure_nail"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-rose-400 hover:text-rose-300 transition-colors"
          >
            <Instagram size={20} />
            @Firouzeh_pedicure_nail
          </a>
        </div>
      </footer>
    </div>
  );
}
