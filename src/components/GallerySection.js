import React from 'react';
import './GallerySection.css';

const GallerySection = () => {
  const galleryItems = [
    { id: '0:27', title: 'Spacia', number: '001' },
    { id: '0:31', title: 'Spacia', number: '002' },
    { id: '0:35', title: 'Essential', number: '001' },
    { id: '0:39', title: 'Essential', number: '002' },
    { id: '0:43', title: 'Dockr', number: '001' },
    { id: '0:47', title: 'Dockr', number: '002' },
    { id: '0:51', title: 'New Form Factor', number: '001' },
    { id: '0:55', title: 'New Form Factor', number: '002' },
    { id: '0:59', title: 'New Form Factor', number: '003' },
  ];

  return (
    <section className="GallerySection">
      <div className="gallery-header">
        <span className="label-left">USE CASES</span>
        <span className="label-right">001</span>
      </div>
      <div className="gallery-grid">
        {galleryItems.map((item) => (
          <div key={item.id} className="gallery-item">
            <div className="image-placeholder"></div>
            <div className="item-details">
              <span className="item-title">{item.title}</span>
              <span className="item-number">{item.number}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default GallerySection;
