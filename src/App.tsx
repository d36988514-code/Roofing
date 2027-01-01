/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BlogPost, ServiceItem } from './data/roofingData';
import { HeroSection, Navbar } from './components/NavbarAndHero';
import { AboutSection, ServicesSection, WhyUsSection } from './components/CoreSections';
import { BlogSection, FaqSection, Footer, ReviewsSection } from './components/SocialAndFooter';
import { BlogModal, ContactModal, ServiceModal } from './components/Modals';

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [contactService, setContactService] = useState<string>('Free Roof Inspection');
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  const openContact = (service = 'Free Roof Inspection') => {
    setContactService(service);
    setContactOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#0D0D0D] overflow-x-hidden">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#2BD47D] focus:text-[#0D0D0D] focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar onOpenContact={openContact} />

      <main id="main-content">
        <HeroSection onOpenContact={openContact} />
        <AboutSection onOpenContact={openContact} />
        <ServicesSection
          onSelectService={(service) => setActiveService(service)}
          onOpenContact={openContact}
        />
        <WhyUsSection onOpenContact={openContact} />
        <ReviewsSection />
        <BlogSection onSelectPost={(post) => setActivePost(post)} />
        <FaqSection />
      </main>

      <Footer onOpenContact={openContact} />

      <ContactModal
        open={contactOpen}
        initialService={contactService}
        onClose={() => setContactOpen(false)}
      />

      <ServiceModal
        service={activeService}
        onClose={() => setActiveService(null)}
        onBook={(serviceTitle) => openContact(serviceTitle)}
      />

      <BlogModal
        post={activePost}
        onClose={() => setActivePost(null)}
        onBook={() => openContact('Free Roof Inspection')}
      />
    </div>
  );
}
