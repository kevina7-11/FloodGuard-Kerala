import { useState } from 'react';
import { mockCamps } from '../data/mockData';
import { Search, Home, MapPin, Users, HeartPulse, Droplet, Coffee } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ReliefCampsPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCamps = mockCamps.filter(camp => 
    camp.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    camp.district.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-dark-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-100 mb-2 flex items-center gap-3">
              <Home className="text-primary-500" /> Relief Camps Tracker
            </h1>
            <p className="text-slate-400">Real-time status and availability of safe shelters.</p>
          </div>

          <div className="relative w-full md:w-96">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-500" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2 border border-slate-700 rounded-lg bg-dark-800 text-slate-300 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
              placeholder="Search by camp name or district..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Camp Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCamps.map((camp, i) => (
            <motion.div 
              key={camp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-xl overflow-hidden flex flex-col"
            >
              <div className="p-5 border-b border-slate-700/50">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-slate-200 line-clamp-1">{camp.name}</h3>
                  <span className={`px-2 py-1 rounded text-xs font-semibold shrink-0 ${
                    camp.status === 'Critical' ? 'bg-red-500/20 text-red-400' :
                    camp.status === 'Warning' ? 'bg-orange-500/20 text-orange-400' :
                    'bg-green-500/20 text-green-400'
                  }`}>
                    {camp.status}
                  </span>
                </div>
                <div className="flex items-center text-slate-400 text-sm">
                  <MapPin className="w-4 h-4 mr-1" /> {camp.district}
                </div>
              </div>

              <div className="p-5 flex-1 bg-dark-800/30">
                <div className="space-y-4">
                  
                  {/* Occupancy */}
                  <div>
                    <div className="flex justify-between text-sm mb-1 text-slate-400">
                      <span className="flex items-center gap-1.5"><Users className="w-4 h-4" /> Occupancy</span>
                      <span className="font-medium text-slate-200">{camp.occupancy}</span>
                    </div>
                    <div className="w-full bg-dark-900 rounded-full h-1.5">
                      <div 
                        className={`h-1.5 rounded-full ${camp.status === 'Critical' ? 'bg-red-500' : camp.status === 'Warning' ? 'bg-orange-500' : 'bg-green-500'}`} 
                        style={{ width: `${(parseInt(camp.occupancy.split('/')[0]) / parseInt(camp.occupancy.split('/')[1])) * 100}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Resources Grid */}
                  <div className="grid grid-cols-3 gap-3 pt-2">
                    <div className="bg-dark-900/50 p-2 rounded border border-slate-700/30 text-center">
                      <Coffee className={`w-4 h-4 mx-auto mb-1 ${camp.food === 'Available' ? 'text-green-400' : 'text-red-400'}`} />
                      <div className="text-[10px] text-slate-400 uppercase">Food</div>
                    </div>
                    <div className="bg-dark-900/50 p-2 rounded border border-slate-700/30 text-center">
                      <HeartPulse className={`w-4 h-4 mx-auto mb-1 ${camp.medical === 'Available' ? 'text-green-400' : camp.medical === 'On Call' ? 'text-orange-400' : 'text-red-400'}`} />
                      <div className="text-[10px] text-slate-400 uppercase">Medical</div>
                    </div>
                    <div className="bg-dark-900/50 p-2 rounded border border-slate-700/30 text-center">
                      <Droplet className={`w-4 h-4 mx-auto mb-1 ${camp.water === 'Available' ? 'text-blue-400' : 'text-red-400'}`} />
                      <div className="text-[10px] text-slate-400 uppercase">Water</div>
                    </div>
                  </div>

                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredCamps.length === 0 && (
          <div className="text-center py-20">
            <p className="text-slate-500 text-lg">No relief camps found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}
