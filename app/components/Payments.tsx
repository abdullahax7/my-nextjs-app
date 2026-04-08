'use client';

import Image from 'next/image';

export default function Payments() {
  return (
    <section className="payments-section">
      <div className="container">
        <div className="section-head fade-up" style={{ textAlign: 'center' }}>
          <div className="section-label">Secure Payments</div>
          <h2 className="section-title">Payment Methods We Accept</h2>
          <p className="section-sub" style={{ margin: '0 auto', maxWidth: '600px' }}>Fast, secure, and flexible. Choose the payment method that works best for you.</p>
        </div>
        <div className="payments-grid fade-up">
          <div className="payment-card hover-card">
            <div className="payment-logo-wrap easypaisa" style={{ height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Image src="https://ezmdqfujhwjlnhnncyes.supabase.co/storage/v1/object/sign/logos/easypaisa.webp?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9lNTBiOTNmYy05NTkxLTQ1NjMtYjAzYy1jOTRmMzYwZjBlY2IiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJsb2dvcy9lYXN5cGFpc2Eud2VicCIsImlhdCI6MTc3NDg4OTg3MiwiZXhwIjo0OTI4NDg5ODcyfQ.1-43hT3wm8hBFVu0NbFMHhb8vDybuTzbJxm9GU4EUmw" alt="EasyPaisa" width={120} height={40} style={{ objectFit: 'contain' }} />
            </div>
            <span>EasyPaisa</span>
          </div>
          <div className="payment-card hover-card">
            <div className="payment-logo-wrap jazzcash" style={{ height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Image src="https://ezmdqfujhwjlnhnncyes.supabase.co/storage/v1/object/sign/logos/jazzcash.webp?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9lNTBiOTNmYy05NTkxLTQ1NjMtYjAzYy1jOTRmMzYwZjBlY2IiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJsb2dvcy9qYXp6Y2FzaC53ZWJwIiwiaWF0IjoxNzc0ODg5ODkxLCJleHAiOjQ5Mjg0ODk4OTF9.oAp6h_vKVln0W-YmTHQw-Ot8FdUuxCnPYASJ2DPIpH0" alt="JazzCash" width={120} height={40} style={{ objectFit: 'contain' }} />
            </div>
            <span>JazzCash</span>
          </div>
          {/* Bank Transfer */}
          <div className="payment-card hover-card">
            <div className="payment-logo-wrap bank">
              <svg viewBox="0 0 64 64" width="48" height="48">
                <polygon points="32,4 2,22 62,22" fill="#1e3a5f" />
                <rect x="2" y="22" width="60" height="4" rx="1" fill="#2563eb" />
                <rect x="8" y="26" width="6" height="26" rx="1" fill="#1e3a5f" />
                <rect x="20" y="26" width="6" height="26" rx="1" fill="#1e3a5f" />
                <rect x="38" y="26" width="6" height="26" rx="1" fill="#1e3a5f" />
                <rect x="50" y="26" width="6" height="26" rx="1" fill="#1e3a5f" />
                <rect x="2" y="52" width="60" height="6" rx="2" fill="#2563eb" />
                <circle cx="32" cy="14" r="5" fill="#fff" opacity="0.3" />
              </svg>
            </div>
            <span>Bank Transfer</span>
          </div>
          {/* Crypto / USDT */}
          <div className="payment-card hover-card">
            <div className="payment-logo-wrap crypto">
              <svg viewBox="0 0 64 64" width="48" height="48">
                <circle cx="32" cy="32" r="30" fill="#f7931a" />
                <path d="M43.5 27.2c.6-4-2.5-6.2-6.7-7.6l1.4-5.5-3.3-.8-1.3 5.4c-.9-.2-1.8-.4-2.7-.6l1.3-5.4-3.3-.8-1.4 5.5c-.7-.2-1.4-.3-2.1-.5l-4.5-1.1-.9 3.5s2.5.6 2.4.6c1.3.3 1.6 1.2 1.5 1.9l-1.5 6.2c.1 0 .2 0 .3.1h-.3l-2.2 8.7c-.2.4-.6 1-1.5.8 0 0-2.4-.6-2.4-.6l-1.7 3.8 4.3 1.1c.8.2 1.6.4 2.4.6l-1.4 5.6 3.3.8 1.4-5.5c.9.2 1.8.5 2.7.7l-1.4 5.5 3.3.8 1.4-5.6c5.8 1.1 10.2.7 12-4.6 1.5-4.3-.1-6.7-3.1-8.3 2.2-.5 3.9-2 4.3-5zm-7.7 10.8c-1.1 4.3-8.3 2-10.6 1.4l1.9-7.5c2.4.6 9.9 1.7 8.7 6.1zm1.1-10.9c-1 3.9-7 1.9-8.9 1.4l1.7-6.8c2 .5 8.3 1.4 7.2 5.4z" fill="#fff" />
              </svg>
            </div>
            <span>Crypto</span>
          </div>
          <div className="payment-card hover-card">
            <div className="payment-logo-wrap sadapay" style={{ height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Image src="https://ezmdqfujhwjlnhnncyes.supabase.co/storage/v1/object/sign/logos/sadapay.webp?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9lNTBiOTNmYy05NTkxLTQ1NjMtYjAzYy1jOTRmMzYwZjBlY2IiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJsb2dvcy9zYWRhcGF5LndlYnAiLCJpYXQiOjE3NzQ4ODk5MjUsImV4cCI6NDkyODQ4OTkyNX0.TkmjIIMiRVDnEsy__1X38YaFW2iu828iTI0FTSzKCN0" alt="SadaPay" width={120} height={40} style={{ objectFit: 'contain' }} />
            </div>
            <span>SadaPay</span>
          </div>
          <div className="payment-card hover-card">
            <div className="payment-logo-wrap nayapay" style={{ height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Image src="https://ezmdqfujhwjlnhnncyes.supabase.co/storage/v1/object/sign/logos/nayapay.webp?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9lNTBiOTNmYy05NTkxLTQ1NjMtYjAzYy1jOTRmMzYwZjBlY2IiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJsb2dvcy9uYXlhcGF5LndlYnAiLCJpYXQiOjE3NzQ4ODk5MDgsImV4cCI6NDkyODQ4OTkwOH0.EqvulFMQw0nqoXnTifbDEsS9TTt2txa0gLc-reQzIS8" alt="NayaPay" width={120} height={40} style={{ objectFit: 'contain' }} />
            </div>
            <span>NayaPay</span>
          </div>
        </div>
      </div>
    </section>
  );
}
