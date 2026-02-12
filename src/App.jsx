import React from 'react';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import Hero from './components/home/Hero';
import OurStory from './components/home/OurStory';
//import CustomaryWedding from './components/home/CustomaryWedding';
import Coutumier from './components/home/Coutumier';
import CivilMarriage from './components/home/CivilMarriage';
import ReligiousMarriage from './components/home/ReligiousMarriage';

import WeddingParty from './components/home/WeddingParty';
import GiftList from './components/home/GiftList';
import RSVPSection from './components/home/RSVPSection';

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <section id="home">
        <Hero />
      </section>

      
{/* Notre Histoire - NOUVEAU */}
      <OurStory />

      <section id="gallery" className="py-20 px-4 bg-[#0a0a0a]">
        {/* Galerie - à créer */}
      </section>


  <section id="coutumier">
    <Coutumier />
  </section>

  <section id="religious">
    <ReligiousMarriage/>
  </section> 

  <section id="civil">
    <CivilMarriage/>
  </section> 

  <section id="">
    <WeddingParty/>
  </section>

  <section id="gifts">
    <GiftList/>
  </section>
{/* Change ceci dans ton App.jsx */}
<section id="rsvp">
  <RSVPSection />
</section>
      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;