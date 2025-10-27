

import React, { useRef, useState } from 'react';
import './Gallery.css';
import { FaPlus } from 'react-icons/fa'; // Plus and three-dot menu
 // Dot icon for pager

const initialImages = [
  { src: require('../assets/img1.jpg'), alt: 'Gallery Image 1' },
  { src: require('../assets/img2.jpg'), alt: 'Gallery Image 2' },
  { src: require('../assets/img3.jpg'), alt: 'Gallery Image 3' },
  
];

const Gallery = () => {
  const [images, setImages] = useState(initialImages);
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef();

  const handleAdd = e => {
    const file = e.target.files[0];
    if (!file) return;
    const src = URL.createObjectURL(file);
    setImages([...images, { src, alt: file.name }]);
    e.target.value = null;
  };

  const openFilePicker = () => {
    inputRef.current.click();
  };

  // Handle scroll indicator
  const visibleImages = 3;
  
  const handleScroll = (step) => {
    let newIndex = activeIndex + step;
    if (newIndex < 0) newIndex = 0;
    if (newIndex > images.length - visibleImages) newIndex = images.length - visibleImages;
    setActiveIndex(newIndex);
  };

  return (
    <div className="gallery-card">
      <div className="gallery-header">
        
        <span className='gallery-tab'>Gallery</span>
        <div style={{ display: "flex", gap: "7px", alignItems: "center" }}>
          <button className="add-btn" onClick={openFilePicker}>
            <FaPlus /> ADD IMAGE
          </button>
          
          <input
            type="file"
            accept="image/*"
            ref={inputRef}
            onChange={handleAdd}
            style={{ display: 'none' }}
          />
        </div>
        <div className="gallery-scroll-btns">
        <button
          disabled={activeIndex === 0}
          onClick={() => handleScroll(-1)}
          className="scroll-btn"
        >‹</button>
        <button
          disabled={activeIndex >= images.length - visibleImages}
          onClick={() => handleScroll(1)}
          className="scroll-btn"
        >›</button>
      </div>
      </div>
      
      <div className="gallery-images">
        {images.slice(activeIndex, activeIndex + visibleImages).map((img, idx) => (
          <div key={idx} className="gallery-item">
            <img src={img.src} alt={img.alt} />
          </div>
        ))}
      </div>
      
    </div>
  );
};

export default Gallery;