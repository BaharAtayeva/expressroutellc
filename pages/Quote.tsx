import React, { useState } from 'react';
import { Package, MapPin, Calculator, Sparkles, AlertCircle } from 'lucide-react';
import { generateSmartQuote } from '../services/geminiService';
import { QuoteRequest, QuoteResponse } from '../types';

const Quote: React.FC = () => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [quoteData, setQuoteData] = useState<QuoteRequest>({
    origin: '',
    destination: '',
    weight: 1,
    dimensions: '',
    type: 'Standard Box',
    notes: ''
  });
  const [result, setResult] = useState<QuoteResponse | null>(null);

  const handleCalculate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await generateSmartQuote(quoteData);
      setResult(response);
      setStep(2);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-brand-light min-h-screen">
      <div className="bg-brand-navy pt-32 pb-20 text-center text-white relative overflow-hidden">
        {/* Abstract background element */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10">
          <div className="absolute top-[-50%] left-[-20%] w-[500px] h-[500px] bg-brand-orange rounded-full blur-[100px]"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-1 rounded-full mb-4 border border-white/20">
            <Sparkles size={16} className="text-brand-orange" />
            <span className="text-sm font-medium">AI-Powered Estimates</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Get a Smart Quote</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">Instant estimates for your shipments powered by Gemini AI analysis.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          
          {step === 1 && (
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden animate-slide-up">
              <div className="bg-slate-50 border-b border-slate-100 p-6 flex justify-between items-center">
                <h3 className="text-xl font-bold text-brand-navy flex items-center gap-2">
                  <Calculator className="text-brand-orange" /> Shipment Details
                </h3>
              </div>
              
              <form onSubmit={handleCalculate} className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                        <MapPin size={16} className="text-brand-orange" /> Origin City
                      </label>
                      <input 
                        required
                        type="text" 
                        value={quoteData.origin}
                        onChange={e => setQuoteData({...quoteData, origin: e.target.value})}
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none transition-all"
                        placeholder="e.g. New York, NY"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                        <MapPin size={16} className="text-brand-orange" /> Destination City
                      </label>
                      <input 
                        required
                        type="text" 
                        value={quoteData.destination}
                        onChange={e => setQuoteData({...quoteData, destination: e.target.value})}
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none transition-all"
                        placeholder="e.g. London, UK"
                      />
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                          <Package size={16} className="text-brand-orange" /> Weight (kg)
                        </label>
                        <input 
                          required
                          type="number" 
                          min="1"
                          value={quoteData.weight}
                          onChange={e => setQuoteData({...quoteData, weight: parseFloat(e.target.value)})}
                          className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Package Type</label>
                        <select 
                          value={quoteData.type}
                          onChange={e => setQuoteData({...quoteData, type: e.target.value})}
                          className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none transition-all bg-white"
                        >
                          <option>Standard Box</option>
                          <option>Crate</option>
                          <option>Pallet</option>
                          <option>Container (20ft)</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Dimensions (LxWxH cm)</label>
                      <input 
                        required
                        type="text" 
                        value={quoteData.dimensions}
                        onChange={e => setQuoteData({...quoteData, dimensions: e.target.value})}
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none transition-all"
                        placeholder="e.g. 50x50x50"
                      />
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Special Requirements / Content Description</label>
                  <textarea 
                    rows={3}
                    value={quoteData.notes}
                    onChange={e => setQuoteData({...quoteData, notes: e.target.value})}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none transition-all"
                    placeholder="e.g. Fragile electronics, requires temperature control..."
                  ></textarea>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 pt-6">
                   <div className="flex items-center text-xs text-slate-500 gap-2">
                     <AlertCircle size={14} /> Estimates are for reference only.
                   </div>
                   <button 
                    type="submit" 
                    disabled={loading}
                    className={`bg-brand-orange text-white px-8 py-3 rounded-lg font-bold hover:bg-orange-600 transition-all shadow-lg shadow-orange-500/30 flex items-center gap-2 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                  >
                    {loading ? 'Analyzing...' : <>Generate Quote <Sparkles size={18} /></>}
                  </button>
                </div>
              </form>
            </div>
          )}

          {step === 2 && result && (
             <div className="bg-white rounded-2xl shadow-xl overflow-hidden animate-fade-in">
               <div className="bg-brand-navy p-8 text-white text-center">
                 <h2 className="text-2xl font-bold mb-2">Your Estimate is Ready</h2>
                 <p className="opacity-80">Based on AI analysis of your route and cargo</p>
               </div>

               <div className="p-8">
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                   <div className="bg-brand-light p-6 rounded-xl border border-slate-200 text-center">
                     <div className="text-sm text-slate-500 mb-1 uppercase tracking-wider font-semibold">Estimated Cost</div>
                     <div className="text-3xl font-bold text-brand-navy">{result.estimatedCost}</div>
                   </div>
                   <div className="bg-brand-light p-6 rounded-xl border border-slate-200 text-center">
                     <div className="text-sm text-slate-500 mb-1 uppercase tracking-wider font-semibold">Transit Time</div>
                     <div className="text-3xl font-bold text-brand-orange">{result.estimatedTime}</div>
                   </div>
                   <div className="bg-brand-light p-6 rounded-xl border border-slate-200 text-center">
                     <div className="text-sm text-slate-500 mb-1 uppercase tracking-wider font-semibold">Recommended</div>
                     <div className="text-lg font-bold text-brand-navy mt-1">{result.recommendedService}</div>
                   </div>
                 </div>

                 <div className="bg-slate-50 p-6 rounded-xl border-l-4 border-brand-orange mb-8">
                   <h4 className="font-bold text-brand-navy mb-2 flex items-center gap-2">
                     <Sparkles size={16} className="text-brand-orange" /> AI Logistics Analysis
                   </h4>
                   <p className="text-slate-700 leading-relaxed">
                     {result.analysis}
                   </p>
                 </div>

                 <div className="flex justify-center gap-4">
                   <button 
                     onClick={() => setStep(1)}
                     className="px-6 py-3 border border-slate-300 rounded-lg font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
                   >
                     Calculate Another
                   </button>
                   <button className="px-6 py-3 bg-brand-navy text-white rounded-lg font-semibold hover:bg-brand-blue transition-colors shadow-lg">
                     Book This Shipment
                   </button>
                 </div>
               </div>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Quote;