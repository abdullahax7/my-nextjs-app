'use client';

import { useState } from 'react';

export default function FAQ() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    'How does the WhatsApp checkout work?',
    'Do I need an account to place an order?',
    'What payment methods do you accept?',
    'How fast is the provisioning?',
    'Can I upgrade my plan later?'
  ];

  return (
    <section id="faq">
      <div className="container" style={{ maxWidth: '800px' }}>
        <div className="section-head fade-up" style={{ textAlign: 'center', margin: '0 auto 56px' }}>
          <div className="section-label">FAQ</div>
          <h2 className="section-title">Questions? Answered.</h2>
        </div>
        <div className="fade-up">
          {faqs.map((question, i) => (
            <div key={i} className={`faq-item ${openFaq === i ? 'open' : ''}`}>
              <button className="faq-q" onClick={() => toggleFaq(i)}>
                {question}
                <span className="faq-icon">+</span>
              </button>
              <div className="faq-a">
                {i === 0 && "When you click 'Order Now', we redirect you to a secure checkout page where you can review your order. Once confirmed, a pre-filled WhatsApp message opens with your order details."}
                {i === 1 && "No account is required on this website. You can place orders directly via WhatsApp and manage your services through our partner portal."}
                {i === 2 && "We accept bank transfers (HBL, UBL, Meezan), EasyPaisa, JazzCash, Payoneer, and cryptocurrency (USDT)."}
                {i === 3 && "Shared hosting and licenses are activated within 1 hour of payment confirmation. Dedicated servers are provisioned within 6-24 hours."}
                {i === 4 && "Absolutely! You can upgrade at any time through your account dashboard or by messaging us on WhatsApp. We calculate pro-rated differences."}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
