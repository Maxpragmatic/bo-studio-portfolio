import React from 'react';
import Header from './Header'; // Re-add the Header import
import Hero from './Hero';
import ContentSection from './ContentSection';
import GallerySection from './GallerySection';
import Footer from './Footer';

function Home() {
  return (
    <div>
      <Header /> {/* Re-add the Header component */}
      <Hero />
      <ContentSection title="About">
        <p>Studio BO is a creative agency based in the UK, specialising in branding, web design, and digital experiences. We work with clients worldwide to create unique and impactful solutions.</p>
      </ContentSection>
      <ContentSection title="Work">
        <GallerySection />
      </ContentSection>
      <ContentSection title="Contact">
        <p>Ready to start your next project with us? Get in touch today.</p>
        <p>Email: info@bostudio.com</p>
        <p>Phone: +44 1234 567890</p>
      </ContentSection>
      <Footer />
    </div>
  );
}

export default Home;
