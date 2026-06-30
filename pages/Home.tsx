import React from 'react';
import HeroSlider from '../components/HeroSlider';
import { Plane, Ship, Truck, Package, ShieldCheck, Clock, Globe, Zap, MapIcon, Map, Gauge, Quote, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; desc: string }> = ({ icon, title, desc }) => (
  <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow border-t-4 border-transparent hover:border-brand-orange group">
    <div className="w-14 h-14 bg-brand-light rounded-full flex items-center justify-center mb-6 group-hover:bg-brand-orange transition-colors">
      <div className="text-brand-orange group-hover:text-white transition-colors">
        {icon}
      </div>
    </div>
    <h3 className="text-xl font-bold mb-3 text-brand-navy">{title}</h3>
    <p className="text-slate-600 leading-relaxed">{desc}</p>
  </div>
);

const Stat: React.FC<{ value: string; label: string }> = ({ value, label }) => (
  <div className="text-center p-6 border border-slate-700 rounded-lg bg-slate-800/50 backdrop-blur-sm">
    <div className="text-4xl font-bold text-brand-orange mb-2">{value}</div>
    <div className="text-slate-300 font-medium">{label}</div>
  </div>
);

const Home: React.FC = () => {
  return (
    <>
      <HeroSlider />
      
      {/* Features Section */}
      <section className="py-24 bg-brand-light">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h4 className="text-brand-orange font-bold uppercase tracking-wider mb-2"></h4>
            <h2 className="text-4xl font-bold text-brand-navy mb-4">About Our Company</h2>
            <p className="text-slate-600 text-lg">Express Route LLC is a fast-growing, professional trucking carrier serving customers across the United States. Based in Texas, we are expanding rapidly driven by our unwaring commitment to reliability, communication, and safety.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Zap strokeWidth={1.0} size={32} />} 
              title="Power-Only Services" 
              desc="Specializing in flexible power-only solutions with plans to expand into Reefer and Flatbed divisions." 
            />
            <FeatureCard 
              icon={<Plane strokeWidth={1.0} size={32} />} 
              title="Nationwide Coverage" 
              desc="Operating across the US with a strong regional presence in Texas. We go where you need us." 
            />
            <FeatureCard 
              icon={<ShieldCheck strokeWidth={1.0} size={32} />} 
              title="Reliability & Safety" 
              desc="Modern fleet of Freightliner Cascadias and a dedicated safety management team monitoring compliance 24/7." 
            />
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <div className="relative">
              <img 
                src="/cascadia.jpeg" 
                alt="Logistics warehouse" 
                className="rounded-lg shadow-2xl z-10 relative"
              />
            
              <div className="absolute -top-10 -left-10 w-full h-full border-2 border-brand-orange rounded-lg z-0 hidden md:block"></div>
            </div>
          </div>
          <div className="lg:w-1/2">
            <h4 className="text-brand-orange font-bold uppercase tracking-wider mb-2">Why Choose Us</h4>
            <h2 className="text-4xl font-bold text-brand-navy mb-6">Safe, Reliable & Express Logistic Transport Solutions</h2>
            <p className="text-slate-600 mb-8 text-lg">
              Every shipment is fully insured and monitored. 99.8% on-time delivery rate across all sectors.
            </p>


            <ul className="space-y-6">
              {[
                { icon: <Truck strokeWidth={1.0} className="w-6 h-6 text-brand-orange" />, title: "Freightliner Cascadia", text: "Our primary workhorse. We operate 5+ units, expanding monthly." },
                { icon: <Clock strokeWidth={1.0} className="w-6 h-6 text-brand-orange" />, title: "Power-Only Services", text: "Maximum flexibility for your trailers. We hook up and go." },
                
              ].map((item, idx) => (
                <li key={idx} className="flex gap-4">
                  <div className="bg-brand-light p-3 rounded-full h-fit">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-brand-navy text-lg">{item.title}</h3>
                    <p className="text-slate-600">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            
            <Link to="/about" className="inline-block mt-10 bg-brand-navy text-white px-8 py-3 rounded-lg font-semibold hover:bg-brand-blue transition-colors">
              More About Us
            </Link>
          </div>
        </div>
      </section>




    {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-16">
          
          {/* 1. KISIM: YAZILAR (SOL TARAFTA) */}
          <div className="lg:w-1/2">
            <h4 className="text-brand-orange font-bold uppercase tracking-wider mb-2">FREIGHTLINER</h4>
            <h2 className="text-4xl font-bold text-brand-navy mb-6">Cascadia Evolution</h2>
            <p className="text-slate-600 mb-8 text-lg">
              Our drivers navigate success with precision and power, behind the wheel of top-tier Freightliner Cascadia trucks. At Express Route LLC, we pride ourselves on delivering excellence on every mile, ensuring your cargo is in the hands of the best and rolling with the finest fleet on the road.
            </p>

            {/* İki Sütunlu Yapı: Features ve Truck Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              
              {/* Features Listesi (Yeşil Tikli) */}
              <div>
                <h3 className="font-bold text-brand-navy text-lg mb-4">Features</h3>
                <ul className="space-y-3">
                  {[
                    "Roll Over Stability Control",
                    "Lane Departure Control",
                    "Sirius/XM Enabled Additional",
                    "Qualcomm Omnitracs"
                  ].map((feature, index) => (
                    <li key={index} className="flex items-center text-slate-600">
                      <Check className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Truck Info Listesi */}
              <div>
                <h3 className="font-bold text-brand-navy text-lg mb-4">Truck info</h3>
                <ul className="space-y-4 text-slate-600">
                  <li>
                    <span className="font-bold text-brand-navy block">Model:</span> Cascadia
                  </li>
                  <li>
                    <span className="font-bold text-brand-navy block">Engine:</span> Detroit DD15
                  </li>
                  <li>
                    <span className="font-bold text-brand-navy block">Sleeper:</span> 72 full-size condo
                  </li>
                  <li>
                    <span className="font-bold text-brand-navy block">Transmission:</span> 12 Speed Auto
                  </li>
                </ul>
              </div>

            </div>
            
            <Link to="/about" className="inline-block mt-4 bg-brand-navy text-white px-8 py-3 rounded-lg font-semibold hover:bg-brand-blue transition-colors">
              More About Us
            </Link>
          </div>

          {/* 2. Right */}
          <div className="lg:w-1/2">
            <div className="relative">
              <img 
                src="/cascadia2.jpeg" 
                alt="Logistics warehouse" 
                className="rounded-lg shadow-2xl z-10 relative w-full h-auto object-cover mx-auto"
              />
            
              {/* */}
              <div className="absolute -top-10 -right-10 w-full h-full border-2 border-brand-orange rounded-lg z-0 hidden md:block"></div>
            </div>
          </div>

        </div>
      </section>






      {/* Stats Parallax */}
      <section 
        className="py-24 bg-fixed bg-cover bg-center relative"
        style={{ backgroundImage: 'url("/surat1.jpg")' }}
      >
        <div className="absolute inset-0 bg-brand-navy/90"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <Stat value="10K+" label="Shipments Delivered" />
            
            <Stat value="400+" label="Corporate Clients" />
            <Stat value="24/7" label="Support Available" />
          </div>
        </div>
      </section>






      {/* Features Section */}
      <section className="py-24 bg-brand-light">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h4 className="text-brand-orange font-bold uppercase tracking-wider mb-2"></h4>
            <h2 className="text-4xl font-bold text-brand-navy mb-4">Client Feedback</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Quote strokeWidth={1.0} size={32} />} 
              title="Amazon Relay Partner" 
              desc="Professional team, reliable service, and excellent communication." 
            />
            <FeatureCard 
              icon={<Quote strokeWidth={1.0} size={32} />} 
              title="TQL Broker" 
              desc="Always on time and easy to work with. Highly recommend." 
            />
            <FeatureCard 
              icon={<Quote strokeWidth={1.0} size={32} />} 
              title="J.B.Hunt" 
              desc="Drivers are respectful, dispatch is responsive, and updates are consistent." 
            />
          </div>
        </div>
      </section>


    
    



      
    </>
  );
};

export default Home;