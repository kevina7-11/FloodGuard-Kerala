import { useState } from 'react';
import { AlertTriangle, Send, CheckCircle2, MapPin, Users, Phone, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SOSPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '', phone: '', location: '', peopleCount: '1', severity: 'High', notes: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: '', phone: '', location: '', peopleCount: '1', severity: 'High', notes: '' });
      }, 5000);
    }, 800);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-dark-900 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Background blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-[500px] bg-red-900/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-2xl mx-auto relative z-10">
        
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-500/10 text-red-500 mb-4">
            <AlertTriangle className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold text-slate-100 mb-2">Emergency SOS Report</h1>
          <p className="text-slate-400">Request immediate rescue assistance. Your report will be visible to nearby rescue teams.</p>
        </div>

        <motion.div 
          className="glass rounded-2xl p-6 sm:p-8 relative"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <AnimatePresence>
            {submitted && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-dark-800/95 backdrop-blur-sm z-20 rounded-2xl flex flex-col items-center justify-center text-center p-8 border border-green-500/30"
              >
                <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">SOS Signal Sent</h3>
                <p className="text-slate-300">Your emergency request has been broadcasted to all active rescue units in your vicinity. Please move to higher ground if possible.</p>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  <User className="w-4 h-4 text-slate-500" /> Full Name
                </label>
                <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full bg-dark-900 border border-slate-700 rounded-lg px-4 py-2.5 text-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50 transition-colors" placeholder="John Doe" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  <Phone className="w-4 h-4 text-slate-500" /> Phone Number
                </label>
                <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full bg-dark-900 border border-slate-700 rounded-lg px-4 py-2.5 text-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50 transition-colors" placeholder="+91 98765 43210" />
              </div>

              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-slate-500" /> Exact Location / Landmark
                </label>
                <input required type="text" name="location" value={formData.location} onChange={handleChange} className="w-full bg-dark-900 border border-slate-700 rounded-lg px-4 py-2.5 text-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50 transition-colors" placeholder="House no, Street name, District" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  <Users className="w-4 h-4 text-slate-500" /> Number of People
                </label>
                <input required type="number" min="1" name="peopleCount" value={formData.peopleCount} onChange={handleChange} className="w-full bg-dark-900 border border-slate-700 rounded-lg px-4 py-2.5 text-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50 transition-colors" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Severity Level</label>
                <select name="severity" value={formData.severity} onChange={handleChange} className="w-full bg-dark-900 border border-slate-700 rounded-lg px-4 py-2.5 text-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50 transition-colors appearance-none">
                  <option value="Critical">Critical - Life Threatening</option>
                  <option value="High">High - Need Evacuation</option>
                  <option value="Moderate">Moderate - Stranded</option>
                </select>
              </div>

              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-medium text-slate-300">Additional Notes (Medical conditions, kids/elderly)</label>
                <textarea rows="3" name="notes" value={formData.notes} onChange={handleChange} className="w-full bg-dark-900 border border-slate-700 rounded-lg px-4 py-2.5 text-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50 transition-colors resize-none" placeholder="Any specific details rescuers should know..."></textarea>
              </div>

            </div>

            <button type="submit" className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold py-3.5 px-4 rounded-lg shadow-lg shadow-red-600/30 transition-all hover:scale-[1.02] active:scale-95">
              <Send className="w-5 h-5" /> Broadcast SOS Signal
            </button>
            <p className="text-xs text-center text-slate-500 mt-4">Do not test this form in a real production environment.</p>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
