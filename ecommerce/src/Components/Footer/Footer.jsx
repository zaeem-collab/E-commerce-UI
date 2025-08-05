// src/components/Footer.jsx
import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-black text-white px-6 py-10">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 grid-cols-1 gap-8">
        
        {/* Logo and Description */}
        <div>
          <h2 className="text-2xl font-bold mb-2">Shopsy</h2>
          <p className="text-sm text-gray-400">
            Lorem ipsum dolor sit amet consectetur. Lorem ipsum dolor sit amet consectetur adipisicing elit. Reprehenderit, voluptate.
          </p>
        </div>

        {/* Important Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Important Links</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
            <li>Blog</li>
          </ul>
        </div>

        {/* Duplicate Links Section */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Links</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
            <li>Blog</li>
          </ul>
        </div>

        {/* Contact & Socials */}
        <div className="space-y-3">
          <div className="flex gap-4">
            <a href="#" className="text-gray-400 hover:text-white"><FaInstagram /></a>
            <a href="#" className="text-gray-400 hover:text-white"><FaFacebookF /></a>
            <a href="#" className="text-gray-400 hover:text-white"><FaLinkedinIn /></a>
          </div>
          <p className="text-sm text-gray-400">Noida, Uttar Pradesh</p>
          <p className="text-sm text-gray-400">+91 1234567890</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
