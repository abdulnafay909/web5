import React, { useState } from "react";
import { motion } from "framer-motion";

// Images
import logoImage from "./assets/logo.png";
import s1 from "./assets/s1.png";
import s5 from "./assets/s5.jpg";
import s6 from "./assets/s6.jpg";
import s8 from "./assets/s8.jpg";
import s11 from "./assets/s11.jpg";
import s16 from "./assets/s16.jpg";
import s17 from "./assets/s17.png";
import s18 from "./assets/s18.jpg";
import s19 from "./assets/s19.jpg";
import s30 from "./assets/s30.jpg";
import Frame10 from "./assets/Frame10.png";
import s111 from "./assets/s111.png"
import s22 from "./assets/s22.png"
import s44 from "./assets/s44.png"
import s55 from "./assets/s55.png"
import s66 from "./assets/s66.png"
import Group153 from "./assets/Group153.png";
import Group32 from "./assets/Group32.png";
import Group00 from "./assets/Group00.png";



function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const sectionVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen font-sans text-gray-900 scroll-smooth bg-gray-50">

      {/* Navbar */}
      <nav className="fixed w-full top-0 z-50 bg-[#E81626]">
        <div className="container mx-auto flex justify-between items-center py-4 px-4 md:px-6">
          <img
            src={logoImage}
            alt="Logo"
            className="h-10 w-auto cursor-pointer"
            onClick={() => scrollTo("home")}
          />
          {/* Desktop Menu */}
          <div className="hidden md:flex flex-wrap space-x-4 lg:space-x-6 text-white font-medium">
            {["home","about","services","whyUs","industries","contact"].map((section) => (
              <span
                key={section}
                onClick={() => scrollTo(section)}
                className="hover:text-yellow-300 cursor-pointer capitalize"
              >
                {section.replace(/([A-Z])/g, ' $1')}
              </span>
            ))}
          </div>
          {/* Desktop Get Started Button */}
          <div className="hidden md:block">
            <button
  className="bg-gradient-to-r from-[#8B0000] to-[#FF3B3B] text-white font-semibold px-6 md:px-8 py-3 rounded-lg shadow-lg self-start md:self-start hover:opacity-90 transition-all duration-300"
              onClick={() => scrollTo("contact")}
            >
              Get Started
            </button>
          </div>
          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-white text-2xl"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-[#E81626] shadow-md">
            <div className="flex flex-col text-center space-y-4 py-4">
              {["home","about","services","whyUs","industries","contact"].map((section) => (
                <span
                  key={section}
                  onClick={() => scrollTo(section)}
                  className="hover:text-yellow-300 cursor-pointer text-white font-medium capitalize"
                >
                  {section.replace(/([A-Z])/g, ' $1')}
                </span>
              ))}
              <button
                className="bg-white text-red-600 px-4 py-2 rounded-lg shadow-lg hover:scale-105 transition"
                onClick={() => scrollTo("contact")}
              >
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <motion.section
  id="home"
  className="relative py-28 sm:py-32 md:py-36 px-4 md:px-6 overflow-hidden text-white"
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  variants={sectionVariants}
>
  {/* Background */}
  <img
    src={s5}
    alt="Background"
    className="absolute top-0 left-0 w-full h-full object-cover z-0"
  />

  {/* Content Wrapper */}
  <div className="relative z-20 flex flex-col md:flex-row items-center md:items-center max-w-6xl mx-auto">
    
    {/* Left Image */}
    <div className="flex-shrink-0 w-full md:w-1/2 flex justify-start">
      <img
        src={s17}
        alt="Overlay"
        className="w-2/3 sm:w-1/2 md:w-full max-w-xs md:max-w-md"
      />
    </div>

    {/* Right Content */}
    <motion.div className="mt-8 md:mt-0 md:ml-8 flex flex-col justify-center w-full md:w-1/2">
      <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold mb-6 text-shadow-lg">
        Transforming <span className="text-yellow-400">Ideas</span> into Digital Reality
      </h1>
      <p className="text-sm sm:text-base md:text-lg text-white font-medium max-w-full sm:max-w-md md:max-w-xl mb-6">
        Empowering businesses with <strong>scalable</strong> and <strong>high-performance</strong> software solutions.
      </p>
      <motion.button
  className="bg-gradient-to-r from-[#8B0000] to-[#FF3B3B] text-white font-semibold px-6 md:px-8 py-3 rounded-lg shadow-lg self-start md:self-start hover:opacity-90 transition-all duration-300"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => scrollTo("contact")}
      >
        Let’s Talk
      </motion.button>
    </motion.div>
  </div>
</motion.section>

      {/* About Section */}
      <motion.section
        id="about"
        className="py-16 sm:py-20 md:py-24 px-4 md:px-6 text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{once:true}}
        variants={sectionVariants}
      >
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 text-red-500 drop-shadow-lg">Who We Are</h3>
        <p className="max-w-full sm:max-w-3xl mx-auto text-gray-700 mb-12 text-sm sm:text-base md:text-lg">
          Appicoders is a global software agency crafting digital experiences for startups and enterprises. We combine <span className="text-red-500 font-semibold">innovation</span>, <span className="text-red-500 font-semibold">technology</span>, and <span className="text-red-500 font-semibold">design</span> to build solutions that shape the future.
        </p>
        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-6 md:gap-10 mt-8">
          {[{ title: "Innovation", desc: "Turning new ideas into impactful solutions." },
            { title: "Integrity", desc: "Transparent, ethical, and reliable collaboration." },
            { title: "Excellence", desc: "Delivering quality beyond expectations." }].map((card, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }} className="w-full sm:w-64 bg-white p-4 sm:p-6 md:p-8 rounded-xl shadow-md hover:shadow-xl transition">
              <h4 className="text-lg sm:text-xl font-semibold text-red-500 mb-2">{card.title}</h4>
              <p className="text-gray-700 text-sm sm:text-base">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

   {/* Services Section */}
<section
  id="services"
  className="relative px-5 md:px-6 bg-cover bg-center 
  min-h-[650px] sm:min-h-[700px] md:min-h-[auto] py-20 sm:py-24 md:py-32"
  style={{ backgroundImage: `url(${s30})` }}
>
  {/* Right Side Decorative Image */}
  <img
    src={s1}
    alt="Overlay"
    className="hidden md:block absolute top-10 right-0 w-[28%] h-full object-contain opacity-90 pointer-events-none"
  />

  {/* Section Title */}
  <div className="relative z-10 max-w-6xl mx-auto mb-14 top-10">
    <h2 className="text-3xl sm:text-3xl md:text-4xl font-bold text-white">
      OUR SERVICES
    </h2>
    <p className="text-sm sm:text-base text-white mt-2">
      Get to know about what we're good at.
    </p>
  </div>

  {/* Services Grid */}
  <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-10">
    {[
      { img: s16, title: "Custom Applications", desc: "Android and Wearable Apps" },
      { img: s18, title: "Web Development", desc: "Progressive Web Apps" },
      { img: s19, title: "Augmented Reality", desc: "Futuristic AR Apps" },
      { img: s11, title: "Artificial Intelligence", desc: "Innovative AI & ML Solutions" },
      { img: s11, title: "E-Commerce", desc: "Custom Blockchain Solution" },
    ].map((item, i) => (
      <div key={i} className="flex items-start gap-3">
        <img src={item.img} alt={item.title} className="w-10 h-10 sm:w-12 sm:h-12" />
        <div>
          <h4 className="text-white font-semibold text-base sm:text-lg leading-tight">
            {item.title}
          </h4>
          <p className="text-white text-xs sm:text-sm mt-1 opacity-90">
            {item.desc}
          </p>
        </div>
      </div>
    ))}
  </div>
</section>

{/* Frame10 Section */}
<section
  className="
    relative 
    w-full 
    px-4 md:px-6
    py-32 sm:py-48 md:py-64\
    bg-center 
    bg-no-repeat 
    bg-contain        /* Mobile: show full image */
    sm:bg-cover       /* Tablet/Desktop: cover background nicely */
  "  style={{
    backgroundImage: `url(${Frame10})`, // adjust path if needed
  }}
>
  

</section>

 
    
<section
  id="whyUs"
  className="
    relative w-full 
    max-w-2xl mx-auto 
    min-h-[60vh] 
    flex items-center justify-center 
    px-4 md:px-6 
    py-16 sm:py-20 md:py-24
    bg-center
    bg-no-repeat
    bg-contain          /* Mobile: show full image, no crop */
    sm:bg-cover         /* Tablet/Desktop: normal hero background */
  "  style={{ backgroundImage: `url(${require('./assets/Group142.png')})` }}
>
  <div className="relative z-10 text-center text-white max-w-3xl">
 
  </div>
</section>


      {/* Industries Section */}
      <motion.section
        id="industries"
        className="py-16 sm:py-20 md:py-24 px-4 md:px-6 text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
      >
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 sm:mb-10 text-red-500 drop-shadow-lg">Industries We Serve</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-10 max-w-6xl mx-auto">
          {["Healthcare","Fintech","Education","Travel & Tourism","E-Commerce","Real Estate"].map((name,i)=>(
            <motion.div key={i} whileHover={{ y:-4 }} className="bg-white p-4 sm:p-6 md:p-6 rounded-lg shadow-md hover:shadow-xl transition flex flex-col items-center gap-2 sm:gap-3">
              <img src={s19} alt={name} className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 object-cover rounded-lg"/>
              <h4 className="text-lg sm:text-xl md:text-xl font-semibold mb-1 text-red-500">{name}</h4>
              <p className="text-gray-700 text-xs sm:text-sm md:text-base text-center">Innovative solutions tailored for the {name.toLowerCase()} sector.</p>
            </motion.div>
          ))}
        </div>
      </motion.section>
  
<section
  id="whyUs"
  className="relative w-full min-h-screen bg-cover bg-center flex flex-col items-center justify-center px-4 md:px-6 py-16 sm:py-20 md:py-24"
  style={{ backgroundImage: `url(${require('./assets/Group172.png')})` }}
>
  {/* Optional dark overlay for contrast */}
  <h3 className="text-3xl  sm:text-3x1 md:text-4xl font-bold mb-8 sm:mb-10 text-white drop-shadow-lg text-center">
    Products
  </h3>

  <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-3 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-12">
    {[s111, s22, s44, s55, s66, s22].map((img, i) => (
      <div
        key={i}
        className="w-full sm:w-full md:w-52 h-24 sm:h-48 md:h-52 bg-white shadow-lg flex items-center justify-center overflow-hidden rounded-lg"
      >
        <img
          src={img}
          alt={`icon-${i}`}
          className="w-3/4 h-3/4 object-contain"
        />
      </div>
    ))}
  </div>
</section>

<section
 className="
    relative w-full mx-auto 
    min-h-screen 
    flex items-center justify-center
    px-4 md:px-6 
    py-16 sm:py-20 md:py-24
    bg-center 
    bg-no-repeat 
    bg-contain        /* Mobile: show full image */
    sm:bg-cover       /* Desktop: hero style full background */
  "  style={{
    backgroundImage: `url(${Group153})`, // adjust path if needed
  }}
>
  

</section>
      {/* Contact Section */}
<motion.section
  id="contact"
  style={{ backgroundImage: `url(${Group32})` }}
  className="relative w-full min-h-screen bg-center bg-cover bg-no-repeat py-16 sm:py-20 md:py-24 px-4 md:px-6"
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  variants={sectionVariants}
>
  <div className="absolute inset-0 bg-black/30"></div> {/* optional overlay for better readability */}

  <div className="relative max-w-2xl mx-auto flex flex-col md:flex-row items-center gap-8 sm:gap-12 md:gap-12">
    <div className="flex-1 bg-white/90 backdrop-blur-sm rounded-xl shadow-lg p-4 sm:p-6 md:p-8">
      <h3 className="text-2xl sm:text-3xl md:text-3xl font-bold mb-4 sm:mb-6 md:mb-6 text-red-500 drop-shadow-lg text-center md:text-left">
        Let’s Work Together
      </h3>
      <form className="flex flex-col gap-3 sm:gap-4 md:gap-4">
        <input
          type="text"
          placeholder="Name"
          className="border border-gray-300 p-2 sm:p-3 rounded-lg"
        />
        <input
          type="email"
          placeholder="Email"
          className="border border-gray-300 p-2 sm:p-3 rounded-lg"
        />
        <textarea
          placeholder="Message"
          className="border border-gray-300 p-2 sm:p-3 rounded-lg"
          rows="5"
        />
        <button className="bg-red-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg hover:bg-red-700 transition font-semibold">
          Send Message
        </button>
      </form>
    </div>
  </div>
</motion.section>
<section
  className="relative w-[100%] mx-auto  bg-center bg-cover bg-no-repeat flex items-center justify-center px-4 sm:px-6 md:px-8 py-16 sm:py-16 md:py-32"
  style={{
    backgroundImage: `url(${Group00})`, // adjust path if needed
  }}
>
  

</section>

    </div>
  );
}

export default App;
