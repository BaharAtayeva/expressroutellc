import React from 'react';
import { Users, Target, Award, TrendingUp, Clock, MapPin } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* YENİ KOD: Resimli Header */}
      <div 
        className="relative pt-32 pb-20 text-center text-white bg-cover bg-center"
        style={{ backgroundImage: 'url("/about_us.jpeg")' }} // Resmin adını buraya yaz
      >
        {/* Karartma Katmanı (Yazı okunsun diye) */}
        <div className="absolute inset-0 bg-brand-navy/80"></div>

        {/* Yazı İçeriği (En üste çıksın diye z-10 ekledik) */}
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Express Route LLC</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="flex flex-col lg:flex-row gap-16 items-center mb-24">
          <div className="lg:w-1/2">
            <img src="/about.webp" alt="Team meeting" className="rounded-xl shadow-2xl" />
          </div>
          <div className="lg:w-1/2">
            
            
            <p className="text-slate-600 mb-6 text-lg leading-relaxed">
              We are a dedicated team of trucking professionals committed to changing the logistics landscape through transparency and efficiency. Although we are a young company, our growth has been exponential due to our unwavering focus on customer satisfaction. 
            </p>
            <p className="text-slate-600 text-lg leading-relaxed">
              Our Goal: To build long-term partnerships by providing consistent, dependable service every day.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {[
            { icon: <TrendingUp strokeWidth={1.0} className="w-10 h-10" />, title: "Fast-Growing Fleet", text: "" },
            { icon: <Clock strokeWidth={1.0} className="w-10 h-10" />, title: "24/7 Dispatch Support", text: "" },
            { icon: <MapPin strokeWidth={1.0} className="w-10 h-10" />, title: "Real-time Load Tracking", text: "" }
          ].map((item, idx) => (
            <div key={idx} className="bg-brand-light p-8 rounded-xl text-center hover:-translate-y-2 transition-transform duration-300">
              <div className="inline-flex p-4 bg-white rounded-full text-brand-orange shadow-sm mb-6">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-brand-navy mb-3">{item.title}</h3>
              <p className="text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>

        {/* Team Teaser */}
       {/* Team Teaser - YENİ KOD */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-brand-navy mb-12">Our Team</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
             {/* Buradaki listeyi kendine göre düzenleyebilirsin */}
             {[
               {
                 name: "Drivers",
                 role: "Experienced CDL pros",
                 image: "/drivers.jpg" // public klasöründeki resim adı
               },
               {
                 name: "Operating Team",
                 role: "Load planning & routing",
                 image: "/operating.jpg"
               },
               {
                 name: "Dispatch",
                 role: "24/7 Communication",
                 image: "/dispatch.png"
               },
               {
                 name: "Safety",
                 role: "Compliance & ELD monitoring",
                 image: "/safety.jpeg"
               }
             ].map((member, index) => (
               <div key={index} className="group">
                 <div className="relative overflow-hidden rounded-lg mb-4">
                   {/* Resim Kodu */}
                   <img 
                     src={member.image} 
                     alt={member.name} 
                     className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500" 
                   />
                   <div className="absolute inset-0 bg-brand-navy/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                     <p className="text-white font-bold">Contact</p>
                   </div>
                 </div>
                 {/* İsim ve Unvan */}
                 <h4 className="text-xl font-bold text-brand-navy">{member.name}</h4>
                 <p className="text-brand-orange">{member.role}</p>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;