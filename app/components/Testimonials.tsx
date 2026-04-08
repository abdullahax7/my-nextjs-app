'use client';

import { useState } from 'react';

export default function Testimonials() {
  const [isHovered, setIsHovered] = useState(false);

  const testimonials = [
    {
      stars: '★★★★★',
      text: "As a professional blogger and trainer, I personally recommend QaziHost's services. Their support is just awesome. You will also love their services.",
      author: "Sohail Sardar",
      role: "Trainer / Senior Blogger",
      avatar: "https://i.imgur.com/2fq5q25.jpg"
    },
    {
      stars: '★★★★★',
      text: "If you are stucked at some techincal point in blogging, just call the QaziHost support, they will rescue you like 1122. Highly Recommended!",
      author: "Muhammad Faheem",
      role: "Senior Blogger",
      avatar: "https://i.imgur.com/Ghs00O4.jpg"
    },
    {
      stars: '★★★★★',
      text: "In 2022, when Copyright strikes were resulting as server suspension... Then I decided to try QaziHost DMCA Ignored service. performance is rocking up!",
      author: "Rao Irfan",
      role: "Senior Blogger",
      avatar: "https://i.imgur.com/GUORUhh.jpg"
    },
    {
      stars: '★★★★★',
      text: "Qazi.Host deserves a solid five-star rating for its exceptional web hosting services. They are life saver. Their service is always up. I just love em ❤",
      author: "Fatima Ijaz",
      role: "Blogger",
      avatar: "" 
    },
    {
      stars: '★★★★★',
      text: "I recently switched to Qazi Host. The migration process was seamless. The team at Qazi Host took care of everything without any downtime.",
      author: "Muhammad Ali",
      role: "Blogger",
      avatar: "https://i.imgur.com/cPAJyOx.jpg"
    },
    {
      stars: '★★★★★',
      text: "My experience has been fantastic, and I look forward to a long and successful partnership with Qazi Host for my website hosting needs.",
      author: "Rana Shumail",
      role: " R.I.P. 💔",
      avatar: "https://i.imgur.com/XXDlrRu.jpg"
    },
    {
      stars: '★★★★★',
      text: "I've been with Qazi Host for over a year now, and I'm extremely satisfied. The user-friendly control panel makes it easy to manage.",
      author: "Muhammad Rizwan",
      role: "Pro Blogger",
      avatar: "https://i.imgur.com/ni1rMO4.png"
    },
    {
      stars: '★★★★★',
      text: "Choosing Qazi Host was one of the best decisions for my online business. Their plans are feature-rich and competitively priced.",
      author: "Qistas Khan",
      role: "Pro Blogger",
      avatar: "https://i.imgur.com/ReiTgwj.jpg"
    },
    {
      stars: '★★★★★',
      text: "I've tried several hosting providers, but Qazi.host stands out. Their customer support has been top-notch – responsive and knowledgeable.",
      author: "Khawar Aman Khan",
      role: "Blogger / Designer",
      avatar: "https://i.imgur.com/I1IXKDI.jpg"
    },
    {
      stars: '★★★★★',
      text: "Choosing QaziHost was one of the best decisions for my business. The technical support team is not only knowledgeable but also friendly.",
      author: "Muhammad Aqeel",
      role: "Senior Blogger",
      avatar: "https://i.imgur.com/foRMgX1.jpeg"
    },
    {
      stars: '★★★★★',
      text: "As the agency behind Webxoo, we choose QaziHost for all our high-traffic client projects. Their NVMe speed and Mon-Fri WhatsApp support are truly industrial-grade. Highly recommended for professionals.",
      author: "Webxoo Team",
      role: "Infrastructure Partners",
      avatar: "" 
    }
  ];

  return (
    <section className="testimonials-section">
      <div className="container" style={{ textAlign: 'center', marginBottom: '40px' }}>
        <div className="section-head fade-up">
          <div className="section-label">Testimonials</div>
          <h2 className="section-title">Our Client&apos;s Love</h2>
          <p className="section-sub" style={{ margin: '16px auto 0' }}>Hear it straight from the source – our valued clients! Real stories, real smiles. Your success story could be next!</p>
        </div>
      </div>
      <div 
         className={`testi-slider-wrapper ${isHovered ? 'paused' : ''}`} 
         onMouseEnter={() => setIsHovered(true)}
         onMouseLeave={() => setIsHovered(false)}
       >
        <div className="testi-slider-track">
          {[...Array(2)].map((_, setIndex) => (
            <div className="testi-slider-set" key={setIndex} aria-hidden={setIndex === 1}>
              {testimonials.map((t, idx) => (
                <div className="testi" key={`${setIndex}-${idx}`}>
                  <div className="testi-stars">{t.stars}</div>
                  <p>&quot;{t.text}&quot;</p>
                  <div className="testi-author">
                    <div className="avatar" style={t.avatar ? { backgroundImage: `url(${t.avatar})`, backgroundSize: 'cover' } : { background: 'linear-gradient(135deg, #f85727, #ff8c00)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: '#fff' }}>
                      {!t.avatar && t.author.charAt(0)}
                    </div>
                    <div className="author-info"><strong>{t.author}</strong><span>{t.role}</span></div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
