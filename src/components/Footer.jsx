import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Phone, Mail, MapPin, ArrowRight, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#082f49] border-t border-[#0ea5e9]/30 text-slate-200 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Col 1: About Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 rounded-full bg-white p-1 border-2 border-[#0284c7] shrink-0 flex items-center justify-center shadow-md">
                <img src="/logo.jpg" alt="Consult Medico Legal Logo" className="w-full h-full object-contain rounded-full" />
              </div>
              <div>
                <span className="font-heading text-xl font-black text-white tracking-wider block">CONSULT</span>
                <span className="text-[10px] uppercase font-extrabold tracking-widest flex items-center gap-1">
                  <span className="text-[#38bdf8]">MEDICO</span>
                  <span className="text-[#ef4444]">LEGAL</span>
                </span>
              </div>
            </div>
            <p className="text-xs text-sky-100 leading-relaxed font-medium">
              Online Confidential Consultation & Expert opinion based on documents on all medicolegal matters, forensic death investigations, medical negligence screening, and post-mortem report reviews across India.
            </p>
            <div className="flex items-center gap-2 text-xs text-sky-200 bg-[#0c4a6e]/70 p-2.5 rounded-xl border border-sky-400/30 font-semibold">
              <ShieldCheck size={16} className="shrink-0 text-sky-300" />
              <span>100% Confidential & Independent medical & Forensic analysis based on documents</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 font-heading tracking-wide border-b border-[#0ea5e9]/30 pb-2">Quick Navigation</h4>
            <ul className="space-y-2.5 text-xs font-semibold">
              <li>
                <Link to="/" className="hover:text-sky-300 transition-colors flex items-center gap-2">
                  <ArrowRight size={12} className="text-sky-400" /> Home Page
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-sky-300 transition-colors flex items-center gap-2">
                  <ArrowRight size={12} className="text-sky-400" /> About Consult Medico Legal
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-sky-300 transition-colors flex items-center gap-2">
                  <ArrowRight size={12} className="text-sky-400" /> All Services Offered
                </Link>
              </li>
              <li>
                <Link to="/founder" className="hover:text-sky-300 transition-colors flex items-center gap-2">
                  <ArrowRight size={12} className="text-sky-400" /> Founder's Profile
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-sky-300 transition-colors flex items-center gap-2">
                  <ArrowRight size={12} className="text-sky-400" /> Contact & Consultation
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Key Client Services */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 font-heading tracking-wide border-b border-[#0ea5e9]/30 pb-2">Client Services</h4>
            <ul className="space-y-2 text-xs font-medium">
              <li><Link to="/services/hospitals" className="hover:text-sky-300 transition-colors">• Doctors & Hospitals</Link></li>
              <li><Link to="/services/lawyers" className="hover:text-sky-300 transition-colors">• Services to Lawyers</Link></li>
              <li><Link to="/services/insurance" className="hover:text-sky-300 transition-colors">• Insurance Claims Investigation</Link></li>
              <li><Link to="/services/death-review" className="hover:text-sky-300 transition-colors">• Independent Death Review</Link></li>
              <li><Link to="/services/lab-reports" className="hover:text-sky-300 transition-colors">• Medical & Forensic Lab Reports</Link></li>
              <li><Link to="/services/corporates" className="hover:text-sky-300 transition-colors">• Services to Corporates</Link></li>
            </ul>
          </div>

          {/* Col 4: Contact & Location */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 font-heading tracking-wide border-b border-[#0ea5e9]/30 pb-2">Reach Us</h4>
            <ul className="space-y-3 text-xs font-medium">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-sky-400 shrink-0 mt-0.5" />
                <span>Consult Medico Legal, Online Case Review & Consultation Hub, Available Across India.</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-sky-400 shrink-0" />
                <a href="mailto:consultmedicolegal@gmail.com" className="hover:text-sky-300 transition-colors">consultmedicolegal@gmail.com</a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-sky-400 shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2">
                    <a href="tel:+918122526282" className="hover:text-sky-300 transition-colors">+91 81225 26282</a>
                    <a
                      href="https://wa.me/918122526282"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="WhatsApp +91 81225 26282"
                      className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 transition-colors text-[11px] font-bold"
                    >
                      <MessageCircle size={13} /> WhatsApp
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <a href="tel:+918489181000" className="hover:text-sky-300 transition-colors">+91 84891 81000</a>
                    <a
                      href="https://wa.me/918489181000"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="WhatsApp +91 84891 81000"
                      className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 transition-colors text-[11px] font-bold"
                    >
                      <MessageCircle size={13} /> WhatsApp
                    </a>
                  </div>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Disclaimer */}
        <div className="mt-12 pt-6 border-t border-[#0ea5e9]/30 text-[11px] text-sky-100 leading-relaxed font-medium">
          <p className="mb-2">
            <span className="font-bold text-white">LEGAL DISCLAIMER:</span> Information provided by Consult Medico Legal is intended strictly for expert opinion, case reconstruction, and medico legal consultation purposes. Online consultations are conducted securely with strict confidentiality standards across India.
          </p>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-4 text-sky-200">
            <div>
              © {new Date().getFullYear()} CONSULT MEDICO LEGAL. All Rights Reserved.
            </div>
            <div className="flex gap-4">
              <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <span>•</span>
              <Link to="/disclaimer-policy" className="hover:text-white transition-colors">Disclaimer Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
