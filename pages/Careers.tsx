import React from 'react';
import { Truck, ShieldCheck, LocateFixed, UserCheck, Radar, Plane, Ship, Package, Briefcase, Anchor, ArrowRight, Warehouse, ClipboardCheck, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    icon: <Truck strokeWidth={1.0} size={35} />,
    title: "Drivers",
    desc: "Experienced CDL drivers who prioritize safety, professionalism, and on-time",
    features: []
  },
  {
    icon: <ShieldCheck strokeWidth={1.0} size={35} />,
    title: "Safety Management",
    desc: "Monitoring compliance, DOT requirements, ELD, logs, and safe driving practices.",
    features: []
  },
  {
    icon: <LocateFixed strokeWidth={1.0} size={35} />,
    title: "Track & Trace",
    desc: "Providing real-time load status updates and communication for all customers.",
    features: []
  },
  {
    icon: <Search strokeWidth={1.0} size={35} />,
    title: "We are always looking for:",
    desc: "",
    features: ["Company drivers", "Owner operators (coming soon)", "Dispatchers", "Safety assistants", "Administrative roles"]
  },
  
  
];

const Services: React.FC = () => {
  return (
    <div className="bg-brand-light min-h-screen">
      {/* Header */}
      {/* Resimli Header Başlangıcı */}
      <div 
        className="relative pt-32 pb-20 text-center text-white bg-cover bg-center"
        style={{ backgroundImage: 'url("/teams.jpeg")' }} // Buraya kendi resminin adını yaz
      >
        {/* Karartma Katmanı (Yazıların okunması için resmin üstüne yarı saydam mavi perde) */}
        <div className="absolute inset-0 bg-brand-navy/80"></div> 

        {/* İçerik (Z-index ile en üste çıkarıyoruz) */}
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Team & Careers</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Our strength is our people. Express Route LLC currently employees 12+ dedicated professionals.
          </p>
        </div>
      </div>
      {/* Resimli Header Bitişi */}

      {/* Content */}
      <div className="container mx-auto px-4 py-20">
        <div className="flex flex-col gap-8 max-w-6xl mx-auto">
          {services.map((service, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group">
              <div className="p-8">
                {/* İKON KUTUSU */}
                <div className="w-16 h-16 bg-[#e0f2fe] rounded-2xl flex items-center justify-center text-[#0095cf] mb-8 group-hover:bg-[#0095cf] group-hover:text-white transition-all duration-300 shadow-sm group-hover:shadow-md group-hover:scale-110">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-brand-navy mb-4">{service.title}</h3>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  {service.desc}
                </p>
                <ul className="space-y-2 mb-8">
                  {service.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center text-slate-500 text-sm">
                      <span className="w-1.5 h-1.5 bg-brand-orange rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="inline-flex items-center text-brand-orange font-semibold hover:text-brand-navy transition-colors">
                Contact Us <ArrowRight size={18} className="ml-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Integration Strip */}
      <div className="bg-white py-16 border-t border-slate-100">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold text-brand-navy mb-8">Trusted by Industry Leaders</h3>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 mt-8">
  {/* Amazon Relay */}
  <div className="text-2xl md:text-3xl font-bold text-slate-400 hover:text-[#FF9900] transition-colors duration-300 cursor-default">
    Amazon Relay
  </div>

  {/* J.B. Hunt */}
  <div className="text-2xl md:text-3xl font-bold text-slate-400 hover:text-[#FFD100] transition-colors duration-300 cursor-default">
    J.B. Hunt
  </div>

  {/* TQL */}
  <div className="text-2xl md:text-3xl font-bold text-slate-400 hover:text-[#005596] transition-colors duration-300 cursor-default">
    TQL
  </div>


  {/* ITS Logistics */}
  <div className="text-2xl md:text-3xl font-bold text-slate-400 hover:text-black transition-colors duration-300 cursor-default">
    ITS Logistics
  </div>


  {/* Freedom Freight */}
  <div className="text-2xl md:text-3xl font-bold text-slate-400 hover:text-black transition-colors duration-300 cursor-default">
    Freedom Freight
  </div>

  {/* Lipsey Logistics */}
  <div className="text-2xl md:text-3xl font-bold text-slate-400 hover:text-black transition-colors duration-300 cursor-default">
    Lipsey Logistics
  </div>

  {/* Syfan Logistics */}
  <div className="text-2xl md:text-3xl font-bold text-slate-400 hover:text-black transition-colors duration-300 cursor-default">
    Syfan Logistics
  </div>
  
  {/* Schneider */}
  <div className="text-2xl md:text-3xl font-bold text-slate-400 hover:text-[#003366] transition-colors duration-300 cursor-default">
    Schneider
  </div>
</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;