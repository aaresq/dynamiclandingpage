'use client';

import { useState, useEffect } from 'react';
import Sidebar from "@/components/sidebar";
import { User, Mail, Calendar, Save, LogOut } from 'lucide-react';

export default function Profil() {
  const [isMale, setIsMale] = useState(true);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');

  useEffect(() => {
    setTimeout(() => {
      setFirstName('');
      setLastName('');
      setEmail('');
      setDob('');
    }, 100);
  }, []);

  const handleSave = () => {
    alert('Profile saved successfully!');
  };

  const handleLogout = () => {
    if (confirm('Are you sure you want to logout?')) {
      alert('Logging out...');
    }
  };

  return (
    <Sidebar title="Profile">
      <div className="min-h-screen bg-deep-blue text-white p-4 md:p-8">
        <div className="flex flex-col lg:flex-row h-full max-w-7xl mx-auto gap-6">
          
          {/* Sidebar Profil */}
          <div className="lg:w-1/3 bg-dark-blue rounded-2xl p-6 md:p-8">
            <div className="text-center mb-8">
              <div className="w-28 h-28 bg-lilac rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-lilac-light">
                <span className="text-3xl font-bold text-deep-blue">👤</span>
              </div>
              <h1 className="text-2xl font-bold">
                {firstName && lastName ? `${firstName} ${lastName}` : 'Your Name'}
              </h1>
              <p className="text-gray-300 mt-1">User</p>
            </div>

            <nav className="space-y-3">
              <div className="flex items-center gap-4 p-4 bg-lilac/20 rounded-xl border border-lilac/30">
                <User size={20} className="text-lilac" />
                <span className="font-medium">Personal Information</span>
              </div>

              <div 
                onClick={handleLogout}
                className="flex items-center gap-4 p-4 hover:bg-red-500/10 rounded-xl cursor-pointer transition-colors mt-6"
              >
                <LogOut size={20} className="text-red-400" />
                <span className="text-red-400">Log Out</span>
              </div>
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1 bg-dark-blue rounded-2xl p-6 md:p-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold">Personal Information</h1>
              <p className="text-gray-400 mt-2">Update your personal details here</p>
            </div>

            <div className="space-y-8">
              {/* Gender Selection */}
              <div>
                <h3 className="text-gray-300 font-medium mb-4">Gender</h3>
                <div className="flex gap-4">
                  <button
                    onClick={() => setIsMale(true)}
                    className={`px-6 py-3 rounded-xl font-medium transition-all ${isMale 
                      ? 'bg-lilac text-deep-blue border-2 border-lilac' 
                      : 'bg-dark-blue/50 text-gray-400 border-2 border-gray-700 hover:border-gray-600'
                    }`}
                  >
                    Male
                  </button>
                  <button
                    onClick={() => setIsMale(false)}
                    className={`px-6 py-3 rounded-xl font-medium transition-all ${!isMale 
                      ? 'bg-lilac text-deep-blue border-2 border-lilac' 
                      : 'bg-dark-blue/50 text-gray-400 border-2 border-gray-700 hover:border-gray-600'
                    }`}
                  >
                    Female
                  </button>
                </div>
              </div>

              {/* Form Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* First Name */}
                <div className="space-y-2">
                  <label className="text-gray-300 font-medium block">First Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />
                    <input
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Enter your first name"
                      className="w-full pl-12 pr-4 py-3 bg-dark-blue/50 border-2 border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-lilac transition-colors"
                    />
                  </div>
                </div>

                {/* Last Name */}
                <div className="space-y-2">
                  <label className="text-gray-300 font-medium block">Last Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />
                    <input
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Enter your last name"
                      className="w-full pl-12 pr-4 py-3 bg-dark-blue/50 border-2 border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-lilac transition-colors"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="text-gray-300 font-medium block">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="w-full pl-12 pr-4 py-3 bg-dark-blue/50 border-2 border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-lilac transition-colors"
                    />
                  </div>
                </div>

                {/* Date of Birth */}
                <div className="space-y-2">
                  <label className="text-gray-300 font-medium block">Date of Birth</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />
                    <input
                      type="text"
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                      placeholder="DD MMM, YYYY"
                      className="w-full pl-12 pr-4 py-3 bg-dark-blue/50 border-2 border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-lilac transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-4 pt-8 border-t border-gray-800">
                <button className="px-8 py-3 rounded-xl border-2 border-gray-700 text-gray-300 font-medium hover:border-gray-600 hover:bg-white/5 transition-all">
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="px-8 py-3 rounded-xl bg-lilac text-deep-blue font-medium hover:bg-lilac-light transition-all flex items-center gap-2 shadow-lg hover:shadow-xl"
                >
                  <Save size={20} />
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Custom CSS untuk warna */}
        <style jsx global>{`
          :root {
            --deep-blue: #0a192f;
            --dark-blue: #112240;
            --lilac: #c8b6ff;
            --lilac-light: #e6dcff;
          }
          
          body {
            background-color: var(--deep-blue);
            margin: 0;
          }
          
          .bg-deep-blue {
            background-color: var(--deep-blue);
          }
          
          .bg-dark-blue {
            background-color: var(--dark-blue);
          }
          
          .bg-lilac {
            background-color: var(--lilac);
          }
          
          .bg-lilac-light {
            background-color: var(--lilac-light);
          }
          
          .text-deep-blue {
            color: var(--deep-blue);
          }
          
          .border-lilac {
            border-color: var(--lilac);
          }
        `}</style>
      </div>
    </Sidebar>

    
  );
}