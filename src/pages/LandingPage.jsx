import { motion } from 'framer-motion';
import { ArrowRight, Activity, Map, Radio, Shield, Users, Smartphone, Droplets, Camera } from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-dark-900 overflow-hidden">
      {/* Hero Section */}
      <div className="relative pt-20 pb-32 lg:pt-32 lg:pb-40 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-primary-900/20 rounded-full blur-[120px]" />
          <div className="absolute top-0 -left-1/2 w-full h-full bg-blue-900/10 rounded-full blur-[120px]" />
        </div>

        <motion.div 
          className="relative text-center z-10"
          initial="initial"
          animate="animate"
          variants={stagger}
        >
          <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 mb-6 text-sm font-medium">
            <Radio className="w-4 h-4 animate-pulse" />
            Live AI-Powered Monitoring Prototype
          </motion.div>
          
          <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-primary-600">
              FloodGuard
            </span> Kerala
          </motion.h1>
          
          <motion.p variants={fadeIn} className="mt-4 max-w-2xl text-xl text-slate-400 mx-auto mb-10">
            An advanced AI-powered disaster management platform prototype designed for real-time flood monitoring, rapid SOS response, and relief coordination.
          </motion.p>
          
          <motion.div variants={fadeIn} className="flex justify-center gap-4">
            <Link to="/dashboard" className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-primary-600 hover:bg-primary-700 shadow-lg shadow-primary-600/30 transition-all hover:scale-105">
              Open Live Dashboard
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link to="/sos" className="inline-flex items-center px-6 py-3 border border-slate-700 text-base font-medium rounded-lg text-slate-300 bg-dark-800 hover:bg-slate-800 hover:text-white transition-all">
              Report SOS
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Stats Section */}
      <div className="border-y border-slate-800 bg-dark-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: 'Active Flood Zones', value: '14', color: 'text-red-500' },
              { label: 'SOS Requests', value: '342', color: 'text-orange-500' },
              { label: 'Rescue Teams Active', value: '56', color: 'text-blue-500' },
              { label: 'Relief Camps', value: '128', color: 'text-green-500' },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-4 rounded-2xl glass"
              >
                <div className={`text-4xl font-bold ${stat.color} mb-2`}>{stat.value}</div>
                <div className="text-sm text-slate-400 uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Core Platform Features</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">Built for resilience and rapid response during critical weather events.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'Live Dashboard', icon: <Map className="w-6 h-6" />, desc: 'Interactive map with real-time risk zones and water levels.', path: '/dashboard' },
            { title: 'SOS Emergency', icon: <Radio className="w-6 h-6" />, desc: 'Quick reporting tool with offline-capable architecture.', path: '/sos' },
            { title: 'Camp Tracking', icon: <Users className="w-6 h-6" />, desc: 'Live inventory and occupancy tracking for relief centers.', path: '/camps' },
            { title: 'AI Prediction', icon: <Activity className="w-6 h-6" />, desc: 'Machine learning models for flood forecasting. (Coming Soon)', path: '#' },
          ].map((feature, i) => (
            <Link key={i} to={feature.path} className="group block">
              <motion.div 
                whileHover={{ y: -5 }}
                className="h-full p-6 rounded-2xl glass hover:border-primary-500/50 transition-colors"
              >
                <div className="w-12 h-12 bg-primary-500/10 rounded-xl flex items-center justify-center text-primary-400 mb-4 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>

      {/* Future Scope Section */}
      <div className="bg-dark-800/20 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Future Integration Scope</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Planned features for the full production release.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Satellite Damage Detection', icon: <Camera />, desc: 'Post-flood damage assessment using automated satellite imagery analysis.' },
              { title: 'SMS/USSD SOS', icon: <Smartphone />, desc: 'Zero-internet reporting channels for cut-off regions.' },
              { title: 'Drone Rescue Sync', icon: <Shield />, desc: 'Coordinating drone drop points directly with the central dashboard.' },
            ].map((feature, i) => (
              <div key={i} className="p-6 rounded-2xl border border-slate-800 bg-dark-900/50 opacity-60">
                <div className="text-slate-500 mb-4">{feature.icon}</div>
                <h3 className="text-lg font-semibold mb-2 text-slate-300">{feature.title}</h3>
                <p className="text-slate-500 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Simple Footer */}
      <footer className="border-t border-slate-800 py-8 text-center text-slate-500 text-sm">
        <div className="max-w-7xl mx-auto px-4">
          <p>FloodGuard Kerala MVP • Developed as a concept prototype.</p>
        </div>
      </footer>
    </div>
  );
}
