import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturesStrip from './components/FeaturesStrip';
import Offerings from './components/Offerings';
import Services from './components/Services';
import DesignIdeas from './components/DesignIdeas';
import Process from './components/Process';
import Projects from './components/Projects';
import Reviews from './components/Reviews';
import CtaBanner from './components/CtaBanner';
import Footer from './components/Footer';
import ConsultationModal from './components/ConsultationModal';
import FloatingWidgets from './components/FloatingWidgets';

export default function App() {
  const [modal, setModal] = useState(false);

  const openModal = () => setModal(true);
  const closeModal = () => setModal(false);

  return (
    <div>
      <Navbar onOpenQuote={openModal} />
      <Hero onOpenQuote={openModal} />
      <FeaturesStrip />
      <Offerings onOpenQuote={openModal} />
      <Services />
      <DesignIdeas />
      <Process />
      <Projects />
      <Reviews />
      <CtaBanner onOpenQuote={openModal} />
      <Footer />
      <ConsultationModal isOpen={modal} onClose={closeModal} />
      <FloatingWidgets onOpenQuote={openModal} />
    </div>
  );
}
