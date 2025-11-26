import React, { useState } from "react";
// สมมติว่าคุณมีไฟล์ไอคอนเหล่านี้ หรือใช้ไลบรารีไอคอน เช่น react-icons
// แต่ในตัวอย่างนี้ ผมจะใช้เพียง 'div' แทนไอคอนจริงเพื่อให้โค้ดทำงานได้
// หากใช้จริงควรติดตั้งและ import ไอคอนจากไลบรารี
// import { FaCode, FaLaptopCode, FaMobileAlt, FaMapMarkerAlt, FaEnvelope, FaPhone } from 'react-icons/fa';

export default function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`
      --- ข้อมูลที่ส่ง ---
      ชื่อ-นามสกุล: ${formData.name}
      อีเมล: ${formData.email}
      ข้อความ: ${formData.message}
      -------------------
      (ในระบบจริงจะส่งข้อมูลไปยัง Server)
    `);
    // รีเซ็ตฟอร์ม (ทางเลือก)
    setFormData({ name: "", email: "", message: "" });
  };

  // ข้อมูลสำหรับส่วน Services (เพิ่มรายละเอียด)
  const servicesData = [
    {
      title: "พัฒนาโปรแกรมสำหรับองค์กรและธุรกิจ",
      description: "ออกแบบและสร้างระบบบริหารจัดการ, CRM, ERP, หรือโปรแกรมเฉพาะทางที่ปรับให้เข้ากับกระบวนการทำงานของคุณ เพื่อเพิ่มประสิทธิภาพและลดต้นทุนการดำเนินงาน",
      iconPlaceholder: "💻", // Icon Placeholder
    },
    {
      title: "Website ออกแบบจัดทำเว็บไซต์",
      description: "รับทำเว็บไซต์สมัยใหม่ Responsive Design สำหรับธุรกิจทุกขนาด ตั้งแต่เว็บไซต์บริษัท, E-commerce, ไปจนถึง Landing Page เน้นความสวยงามและ SEO Friendly",
      iconPlaceholder: "🌐", // Icon Placeholder
    },
    {
      title: "ออกแบบจัดทำแอปพลิเคชัน iOS, Android",
      description: "พัฒนา Mobile Application ที่ทำงานได้ทั้งบน iOS และ Android ด้วยเทคโนโลยี Cross-Platform หรือ Native เพื่อเข้าถึงกลุ่มลูกค้าผ่านสมาร์ทโฟน",
      iconPlaceholder: "📱", // Icon Placeholder
    },
  ];

  return (
    <div className="w-full scroll-smooth">
      {/* Navbar */}
      <nav className="w-full fixed top-0 left-0 bg-white shadow-lg z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
          {/* LOGO */}
          <a href="#introduce" className="flex items-center space-x-2">
            {/* ในการใช้งานจริง: ควรมีโลโก้จริง */}
            <div className="text-3xl font-extrabold text-lime-600">ESARN</div>
            <span className="text-gray-800 text-lg font-bold">dotcom</span>
          </a>

          {/* Desktop Menu */}
          <ul className="flex space-x-10 font-semibold">
            {["หน้าหลัก", "เกี่ยวกับเรา", "บริการ", "ติดต่อ"].map((item, idx) => {
              const hrefs = ["#introduce", "#about", "#services", "#contact"];
              return (
                <li key={idx}>
                  <a
                    href={hrefs[idx]}
                    className="text-lg font-semibold text-gray-700 hover:text-lime-600 transition duration-300 relative after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-0.5 after:bg-lime-600 after:transition-all hover:after:w-full"
                  >
                    {item}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* Introduce Section (Hero Section) 🚀 */}
      <section
        id="introduce"
        className="w-full min-h-screen flex flex-col justify-center items-center bg-lime-600 text-white pt-20"
        style={{ backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.5), rgba(16, 194, 61, 0.5)), url('/hero-bg-placeholder.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}
      // เพิ่ม style เพื่อให้ดูเหมือนมีภาพพื้นหลัง (ต้องมีไฟล์ /hero-bg-placeholder.jpg หรือใช้รูปภาพจริง)
      >
        <div className="text-center p-8 bg-black bg-opacity-30 rounded-lg max-w-4xl">
          <h1 className="text-7xl md:text-8xl font-black mb-4 drop-shadow-2xl animate-pulse">
            บริษัทอีสานดอทคอม
          </h1>
          <p className="mt-4 text-2xl drop-shadow-md font-light italic">
            “เปลี่ยนไอเดียของคุณให้เป็นระบบดิจิทัลที่ขับเคลื่อนธุรกิจ”
          </p>
          <a
            href="#contact"
            className="mt-8 inline-block bg-white text-lime-600 font-bold text-xl py-3 px-8 rounded-full shadow-xl
                hover:bg-lime-50 hover:shadow-2xl transform hover:scale-105 transition duration-300 ease-in-out"
          >
            เริ่มโปรเจกต์ของคุณวันนี้
          </a>
        </div>
      </section>

      {/* About Section 💡 */}
      <section id="about" className="w-full py-24 bg-gray-50 text-center px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-extrabold text-gray-800 mb-4">เกี่ยวกับ <span className="text-lime-600">เรา</span></h2>
          <hr className="w-20 h-1 bg-lime-600 mx-auto mb-12 rounded" />
          <p className="text-xl text-gray-600 leading-relaxed">
            เราคือทีม **บริษัทซอฟต์แวร์** ผู้ให้บริการออกแบบและพัฒนาระบบงานดิจิทัลอย่างครบวงจร ตั้งแต่ การออกแบบจัดทำเว็บไซต์
            สำหรับธุรกิจและหน่วยงานที่ต้องการเพิ่มศักยภาพภายใน ตลอดจนการออกแบบ **รับเขียนโปรแกรมบริหารงาน**
            เพื่อใช้ในการบริหารธุรกิจที่ซับซ้อน เช่น ระบบบริหารการขาย, ระบบวิเคราะห์ตลาด (BI), การบริหารงานของแผนกต่างๆ,
            และการควบคุมการดำเนินงานให้เป็นไปตามระบบที่มีอยู่เดิม
          </p>
          <p className="mt-6 text-xl font-medium text-gray-700">
            ด้วยประสบการณ์และความเชี่ยวชาญ เราพร้อมเป็นพาร์ทเนอร์ด้านเทคโนโลยีที่เชื่อถือได้สำหรับธุรกิจคุณ
          </p>
        </div>
      </section>

      {/* Services Section 🛠️ */}
      <section id="services" className="w-full py-24 text-center px-6 bg-white">
        <h2 className="text-4xl font-extrabold text-gray-800 mb-4">บริการ<span className="text-lime-600">ของเรา</span></h2>
        <hr className="w-20 h-1 bg-lime-600 mx-auto mb-16 rounded" />

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {servicesData.map((service, idx) => (
            <div key={idx} className="p-8 bg-white shadow-xl rounded-2xl border border-gray-100 hover:shadow-2xl transition duration-300 transform hover:-translate-y-2">
              <div className="text-5xl mb-4 text-lime-600">{service.iconPlaceholder}</div>
              <h3 className="text-2xl font-bold mb-3 text-gray-800">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
        <a
          href="#contact"
          className="mt-8 inline-block bg-white text-lime-600 font-bold text-xl py-3 px-8 rounded-full shadow-xl
                hover:bg-lime-50 hover:shadow-2xl transform hover:scale-105 transition duration-300 ease-in-out"
        >
          ปรึกษาโครงการฟรี
        </a>
      </section>

      {/* Contact Section 📧 */}
      <section id="contact" className="w-full py-24 bg-gray-100 px-6">
        <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-4">ติดต่อ<span className="text-lime-600">เรา</span></h2>
        <hr className="w-20 h-1 bg-lime-600 mx-auto mb-16 rounded" />

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info Side */}
          <div className="p-8 bg-white rounded-xl shadow-lg h-full flex flex-col justify-center">
            <h3 className="text-3xl font-bold text-gray-800 mb-6">ข้อมูลติดต่อ</h3>
            <div className="space-y-6 text-lg">
              <div className="flex items-start">
                <div className="text-2xl text-lime-600 mr-4">📍</div> {/* FaMapMarkerAlt */}
                <p className="text-gray-600">ที่ตั้งบริษัท อีสานดอทคอม จำกัด 555/268 ม.1 ต.บ้านทุ่ม อ.เมืองขอนแก่น จ.ขอนแก่น 40000</p>
              </div>
              <div className="flex items-center">
                <div className="text-2xl text-lime-600 mr-4">✉️</div> {/* FaEnvelope */}
                <p className="text-gray-600">webmaster@esarn.com</p>
              </div>
              <div className="flex items-center">
                <div className="text-2xl text-lime-600 mr-4">📞</div> {/* FaPhone */}
                <p className="text-gray-600">0942646926 (ในเวลาทำการ)</p>
              </div>
            </div>
          </div>

          {/* Contact Form Side */}
          <form
            className="p-8 bg-white rounded-xl shadow-lg"
            onSubmit={handleSubmit}
          >
            <h3 className="text-3xl font-bold text-gray-800 mb-6">ส่งข้อความถึงเรา</h3>
            <div className="mb-4">
              <label htmlFor="name" className="block mb-2 font-medium text-gray-700">ชื่อ-นามสกุล</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 transition duration-150"
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-4">
              <label htmlFor="email" className="block mb-2 font-medium text-gray-700">อีเมล</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 transition duration-150"
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-6">
              <label htmlFor="message" className="block mb-2 font-medium text-gray-700">ข้อความ</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                rows="4"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 transition duration-150"
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-blue-700 text-white py-3 rounded-lg font-semibold text-lg shadow-lg
      hover:from-blue-600 hover:to-blue-800 transform hover:-translate-y-0.5 transition-all duration-300"
            >
              ส่งข้อความ
            </button>
          </form>
        </div>
      </section>

      {/* Footer ⬇️ */}
      <footer className="w-full bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex justify-center space-x-6 mb-4">
            {/* Social Media Links Placeholder */}
            <a href="#" className="text-xl hover:text-lime-500 transition">F</a> {/* Facebook Icon Placeholder */}
            <a href="#" className="text-xl hover:text-lime-500 transition">T</a> {/* Twitter Icon Placeholder */}
            <a href="#" className="text-xl hover:text-lime-500 transition">L</a> {/* LinkedIn Icon Placeholder */}
          </div>
          <p className="text-sm border-t border-gray-700 pt-4 mt-4">
            © {new Date().getFullYear()} บริษัทอีสานดอทคอม จำกัด | สงวนลิขสิทธิ์ทั้งหมด
          </p>
        </div>
      </footer>
    </div>
  );
}