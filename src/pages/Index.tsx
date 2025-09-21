import React, { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { BottomNavigation } from '@/components/BottomNavigation';
import { AISupport } from '@/components/sections/AISupport';
import { BookingSystem } from '@/components/sections/BookingSystem';
import { ResourceHub } from '@/components/sections/ResourceHub';
import { PeerSupport } from '@/components/sections/PeerSupport';
import { Statistics } from '@/components/sections/Statistics';
import { AdminDashboard } from '@/components/sections/AdminDashboard';

const Index = () => {
  const [activeSection, setActiveSection] = useState('ai-support');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'ai-support':
        return <AISupport />;
      case 'statistics':
        return <Statistics />;
      case 'booking':
        return <BookingSystem />;
      case 'resources':
        return <ResourceHub />;
      case 'peer-support':
        return <PeerSupport />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <AISupport />;
    }
  };

  return (
    <div className="min-h-screen gradient-bg">
      {/* Sidebar */}
      <Sidebar 
        activeSection={activeSection} 
        onSectionChange={setActiveSection}
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
      />

      {/* Main Content */}
      <div className="w-full">
        {/* Top Bar */}
        <TopBar 
          currentSection={activeSection} 
          onMenuToggle={toggleSidebar}
          isMenuOpen={isSidebarOpen}
        />

        {/* Content Area */}
        <main className="pt-16 pb-14 min-h-screen px-6">
          <div className="animate-fade-in-up">
            {renderSection()}
          </div>
        </main>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation 
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      />
      {/* Floating Background Elements - Professional Mental Health Theme */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-20 left-96 w-32 h-32 bg-wellness-blue/5 rounded-full floating-animation" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-wellness-teal/5 rounded-full floating-animation" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-40 left-20 w-28 h-28 bg-wellness-green/5 rounded-full floating-animation" style={{ animationDelay: '4s' }}></div>
        <div className="absolute bottom-20 right-40 w-20 h-20 bg-wellness-light/8 rounded-full floating-animation" style={{ animationDelay: '1s' }}></div>
      </div>
    </div>
  );
};

export default Index;
