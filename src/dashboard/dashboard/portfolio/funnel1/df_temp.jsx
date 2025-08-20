
import {welcomeTemplates} from "./temp";
export const templates = {
    welcomeTemplates : welcomeTemplates.welcomeTemplates,

  vslTemplates: {
    'vsl_focused': {
      name: 'Professional VSL',
      description: 'A premium video sales letter with modern design.',
      thumbnail: 'https://placehold.co/400x300/6366f1/ffffff?text=Professional+VSL',
      html: `
        <div class="vsl-container">
          <div class="vsl-header">
            <div class="brand-logo">
              <h2>YourBrand</h2>
            </div>
            <div class="trust-indicators">
              <span class="trust-badge">🏆 Award Winning</span>
              <span class="trust-badge">⭐ 4.9/5 Rating</span>
            </div>
          </div>
          
          <div class="vsl-content">
            <div class="headline-section">
              <h1 class="main-headline">Transform Your Business in 30 Days</h1>
              <p class="sub-headline">Watch this exclusive presentation to discover the proven system that's helped over 10,000 entrepreneurs achieve breakthrough results</p>
            </div>
            
            <div class="video-section">
              <div class="video-container">
                <div class="video-wrapper">
                  <iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ?si=abcdefgh" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                </div>
                <div class="video-overlay">
                  <div class="play-button">▶</div>
                </div>
              </div>
            </div>
            
            <div class="benefits-section">
              <div class="benefit-item">
                <div class="benefit-icon">💰</div>
                <div class="benefit-text">
                  <h3>Increase Revenue</h3>
                  <p>Average 300% ROI in first 90 days</p>
                </div>
              </div>
              <div class="benefit-item">
                <div class="benefit-icon">⚡</div>
                <div class="benefit-text">
                  <h3>Fast Implementation</h3>
                  <p>See results in as little as 7 days</p>
                </div>
              </div>
              <div class="benefit-item">
                <div class="benefit-icon">🎯</div>
                <div class="benefit-text">
                  <h3>Proven System</h3>
                  <p>10,000+ successful case studies</p>
                </div>
              </div>
            </div>
            
            <div class="cta-section">
              <button class="cta-button primary">Get Instant Access Now</button>
              <p class="cta-subtext">⏰ Limited Time Offer - Only 24 Hours Left</p>
            </div>
          </div>
        </div>
      `,
      css: `
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          line-height: 1.6;
          color: #1e293b;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
        }
        
        .vsl-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }
        
        .vsl-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 0;
          border-bottom: 1px solid rgba(255,255,255,0.1);
        }
        
        .brand-logo h2 {
          color: white;
          font-size: 1.8rem;
          font-weight: 700;
        }
        
        .trust-indicators {
          display: flex;
          gap: 20px;
        }
        
        .trust-badge {
          background: rgba(255,255,255,0.1);
          color: white;
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 0.9rem;
          border: 1px solid rgba(255,255,255,0.2);
        }
        
        .vsl-content {
          background: white;
          border-radius: 20px;
          margin: 40px 0;
          padding: 60px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        }
        
        .headline-section {
          text-align: center;
          margin-bottom: 50px;
        }
        
        .main-headline {
          font-size: 3.5rem;
          font-weight: 800;
          color: #1e293b;
          margin-bottom: 20px;
          line-height: 1.2;
        }
        
        .sub-headline {
          font-size: 1.3rem;
          color: #64748b;
          max-width: 800px;
          margin: 0 auto;
          line-height: 1.6;
        }
        
        .video-section {
          margin-bottom: 60px;
        }
        
        .video-container {
          position: relative;
          max-width: 800px;
          margin: 0 auto;
        }
        
        .video-wrapper {
          position: relative;
          padding-bottom: 56.25%;
          height: 0;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }
        
        .video-wrapper iframe {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
        }
        
        .video-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(45deg, rgba(99,102,241,0.1), rgba(168,85,247,0.1));
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
          border-radius: 16px;
        }
        
        .video-container:hover .video-overlay {
          opacity: 1;
        }
        
        .play-button {
          width: 80px;
          height: 80px;
          background: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          color: #6366f1;
          box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        }
        
        .benefits-section {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 30px;
          margin-bottom: 50px;
        }
        
        .benefit-item {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 30px;
          background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
          border-radius: 16px;
          border: 1px solid #e2e8f0;
        }
        
        .benefit-icon {
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          flex-shrink: 0;
        }
        
        .benefit-text h3 {
          font-size: 1.2rem;
          margin-bottom: 5px;
          color: #1e293b;
        }
        
        .benefit-text p {
          color: #64748b;
          font-size: 0.95rem;
        }
        
        .cta-section {
          text-align: center;
        }
        
        .cta-button {
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          color: white;
          border: none;
          padding: 20px 60px;
          font-size: 1.3rem;
          font-weight: 600;
          border-radius: 50px;
          cursor: pointer;
          transition: all 0.3s ease;
          text-transform: uppercase;
          letter-spacing: 1px;
          box-shadow: 0 4px 15px rgba(99,102,241,0.4);
        }
        
        .cta-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(99,102,241,0.6);
        }
        
        .cta-subtext {
          margin-top: 15px;
          color: #ef4444;
          font-weight: 600;
          font-size: 1.1rem;
        }
        
        @media (max-width: 768px) {
          .vsl-content {
            padding: 30px;
          }
          
          .main-headline {
            font-size: 2.5rem;
          }
          
          .trust-indicators {
            flex-direction: column;
            gap: 10px;
          }
          
          .benefits-section {
            grid-template-columns: 1fr;
          }
        }
      `,
      
    },
    'vsl_modern': {
      name: 'Modern VSL',
      description: 'Clean, modern video sales letter with split layout.',
      thumbnail: 'https://placehold.co/400x300/0f172a/ffffff?text=Modern+VSL',
      html: `
        <div class="modern-vsl">
          <div class="vsl-grid">
            <div class="content-side">
              <div class="content-header">
                <h1>The Secret That Industry Leaders Don't Want You to Know</h1>
                <p>A breakthrough system that's quietly revolutionizing how successful businesses operate</p>
              </div>
              
              <div class="feature-list">
                <div class="feature">
                  <span class="feature-check">✓</span>
                  <span>Proven by 500+ Fortune 500 companies</span>
                </div>
                <div class="feature">
                  <span class="feature-check">✓</span>
                  <span>3x faster than traditional methods</span>
                </div>
                <div class="feature">
                  <span class="feature-check">✓</span>
                  <span>Zero technical experience required</span>
                </div>
              </div>
              
              <div class="urgency-banner">
                <div class="urgency-icon">🔥</div>
                <div class="urgency-text">
                  <strong>Limited Time:</strong> Only 100 spots available
                </div>
              </div>
            </div>
            
            <div class="video-side">
              <div class="video-frame">
                <iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ" frameborder="0" allowfullscreen></iframe>
              </div>
              <button class="action-button">Watch Free Training Now</button>
            </div>
          </div>
        </div>
      `,
      css: `
        .modern-vsl {
          min-height: 100vh;
          background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
          color: white;
          font-family: 'Inter', sans-serif;
        }
        
        .vsl-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-height: 100vh;
          max-width: 1400px;
          margin: 0 auto;
        }
        
        .content-side {
          padding: 80px 60px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        
        .content-header h1 {
          font-size: 3rem;
          font-weight: 800;
          line-height: 1.2;
          margin-bottom: 30px;
          background: linear-gradient(45deg, #ffffff, #cbd5e1);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .content-header p {
          font-size: 1.3rem;
          color: #cbd5e1;
          margin-bottom: 50px;
          line-height: 1.6;
        }
        
        .feature-list {
          margin-bottom: 40px;
        }
        
        .feature {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 20px;
          font-size: 1.1rem;
        }
        
        .feature-check {
          width: 24px;
          height: 24px;
          background: #10b981;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          font-size: 0.9rem;
        }
        
        .urgency-banner {
          display: flex;
          align-items: center;
          gap: 15px;
          background: linear-gradient(135deg, #ef4444, #dc2626);
          padding: 20px;
          border-radius: 12px;
          border: 1px solid rgba(239, 68, 68, 0.3);
        }
        
        .urgency-icon {
          font-size: 1.5rem;
        }
        
        .urgency-text {
          font-size: 1.1rem;
        }
        
        .video-side {
          background: #1e293b;
          padding: 80px 60px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        }
        
        .video-frame {
          width: 100%;
          max-width: 500px;
          position: relative;
          padding-bottom: 56.25%;
          height: 0;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 20px 40px rgba(0,0,0,0.3);
          margin-bottom: 40px;
        }
        
        .video-frame iframe {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
        }
        
        .action-button {
          background: linear-gradient(135deg, #3b82f6, #1d4ed8);
          color: white;
          border: none;
          padding: 18px 40px;
          font-size: 1.2rem;
          font-weight: 600;
          border-radius: 50px;
          cursor: pointer;
          transition: all 0.3s ease;
          text-transform: uppercase;
          letter-spacing: 1px;
          box-shadow: 0 4px 15px rgba(59, 130, 246, 0.4);
        }
        
        .action-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(59, 130, 246, 0.6);
        }
        
        @media (max-width: 768px) {
          .vsl-grid {
            grid-template-columns: 1fr;
          }
          
          .content-side, .video-side {
            padding: 40px 20px;
          }
          
          .content-header h1 {
            font-size: 2.2rem;
          }
        }
      `,
      js:`alert("hii");`,
    }
  },

  thankyouTemplates: {
    'professional_thankyou': {
      name: 'Professional Thank You',
      description: 'A comprehensive thank you page with next steps.',
      thumbnail: 'https://placehold.co/400x300/10b981/ffffff?text=Professional+Thanks',
      html: `
        <div class="thankyou-container">
          <div class="thankyou-content">
            <div class="success-icon">
              <div class="checkmark">✓</div>
            </div>
            
            <h1 class="main-title">Thank You for Your Purchase!</h1>
            <p class="subtitle">Your order has been successfully processed</p>
            
            <div class="order-details">
              <div class="detail-item">
                <span class="label">Order Number:</span>
                <span class="value">#TY-2024-001</span>
              </div>
              <div class="detail-item">
                <span class="label">Email Sent To:</span>
                <span class="value">your@email.com</span>
              </div>
              <div class="detail-item">
                <span class="label">Total Amount:</span>
                <span class="value">₹2,500</span>
              </div>
            </div>
            
            <div class="next-steps">
              <h3>What Happens Next?</h3>
              <div class="steps-grid">
                <div class="step">
                  <div class="step-number">1</div>
                  <h4>Check Your Email</h4>
                  <p>We've sent your receipt and access details to your email</p>
                </div>
                <div class="step">
                  <div class="step-number">2</div>
                  <h4>Access Your Account</h4>
                  <p>Log in to your dashboard to access your purchase</p>
                </div>
                <div class="step">
                  <div class="step-number">3</div>
                  <h4>Get Support</h4>
                  <p>Our team is ready to help you get started</p>
                </div>
              </div>
            </div>
            
            <div class="action-buttons">
              <button class="btn-primary">Access Dashboard</button>
              <button class="btn-secondary">Download Receipt</button>
            </div>
            
            <div class="support-section">
              <h4>Need Help?</h4>
              <p>Our support team is available 24/7 to assist you</p>
              <div class="support-links">
                <a href="#" class="support-link">📧 Email Support</a>
                <a href="#" class="support-link">💬 Live Chat</a>
                <a href="#" class="support-link">📞 Call Us</a>
              </div>
            </div>
          </div>
        </div>
      `,
      css: `
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        .thankyou-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          font-family: 'Inter', sans-serif;
        }
        
        .thankyou-content {
          background: white;
          border-radius: 20px;
          padding: 60px;
          max-width: 800px;
          width: 100%;
          text-align: center;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        }
        
        .success-icon {
          margin-bottom: 30px;
        }
        
        .checkmark {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #10b981, #059669);
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 2.5rem;
          font-weight: bold;
          margin: 0 auto;
        }
        
        .main-title {
          font-size: 2.5rem;
          font-weight: 800;
          color: #1e293b;
          margin-bottom: 10px;
        }
        
        .subtitle {
          font-size: 1.2rem;
          color: #64748b;
          margin-bottom: 40px;
        }
        
        .order-details {
          background: #f8fafc;
          border-radius: 12px;
          padding: 30px;
          margin-bottom: 40px;
          border: 1px solid #e2e8f0;
        }
        
        .detail-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
          font-size: 1.1rem;
        }
        
        .detail-item:last-child {
          margin-bottom: 0;
        }
        
        .label {
          color: #64748b;
          font-weight: 500;
        }
        
        .value {
          color: #1e293b;
          font-weight: 600;
        }
        
        .next-steps {
          margin-bottom: 40px;
        }
        
        .next-steps h3 {
          font-size: 1.5rem;
          color: #1e293b;
          margin-bottom: 30px;
        }
        
        .steps-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 30px;
          margin-bottom: 40px;
        }
        
        .step {
          text-align: center;
        }
        
        .step-number {
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, #10b981, #059669);
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          font-size: 1.2rem;
          margin-bottom: 15px;
        }
        
        .step h4 {
          color: #1e293b;
          font-size: 1.1rem;
          margin-bottom: 10px;
        }
        
        .step p {
          color: #64748b;
          font-size: 0.95rem;
        }
        
        .action-buttons {
          display: flex;
          gap: 20px;
          justify-content: center;
          margin-bottom: 40px;
          flex-wrap: wrap;
        }
        
        .btn-primary {
          background: linear-gradient(135deg, #10b981, #059669);
          color: white;
          border: none;
          padding: 15px 30px;
          border-radius: 50px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(16, 185, 129, 0.4);
        }
        
        .btn-secondary {
          background: white;
          color: #10b981;
          border: 2px solid #10b981;
          padding: 15px 30px;
          border-radius: 50px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .btn-secondary:hover {
          background: #10b981;
          color: white;
          transform: translateY(-2px);
        }
        
        .support-section {
          padding-top: 30px;
          border-top: 1px solid #e2e8f0;
        }
        
        .support-section h4 {
          color: #1e293b;
          font-size: 1.2rem;
          margin-bottom: 10px;
        }
        
        .support-section p {
          color: #64748b;
          margin-bottom: 20px;
        }
        
        .support-links {
          display: flex;
          gap: 20px;
          justify-content: center;
          flex-wrap: wrap;
        }
        
        .support-link {
          color: #10b981;
          text-decoration: none;
          font-weight: 600;
          padding: 10px 20px;
          border-radius: 25px;
          border: 1px solid #d1fae5;
          transition: all 0.3s ease;
        }
        
        .support-link:hover {
          background: #d1fae5;
          transform: translateY(-1px);
        }
        
        @media (max-width: 768px) {
          .thankyou-content {
            padding: 40px 20px;
          }
          
          .main-title {
            font-size: 2rem;
          }
          
          .steps-grid {
            grid-template-columns: 1fr;
          }
          
          .action-buttons {
            flex-direction: column;
            align-items: center;
          }
          
          .btn-primary, .btn-secondary {
            width: 100%;
            max-width: 300px;
          }
        }
      `
    },
    'minimal_thankyou': {
      name: 'Minimal Thank You',
      description: 'Clean and minimal thank you page design.',
      thumbnail: 'https://placehold.co/400x300/ffffff/1e293b?text=Minimal+Thanks',
      html: `
        <div class="minimal-thankyou">
          <div class="content">
            <div class="icon">✨</div>
            <h1>Thank You</h1>
            <p>Your submission has been received successfully</p>
            <div class="divider"></div>
            <p class="message">We'll get back to you within 24 hours</p>
            <button class="continue-btn">Continue</button>
          </div>
        </div>
      `,
      css: `
        .minimal-thankyou {
          min-height: 100vh;
          background: #f8fafc;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Inter', sans-serif;
        }
        
        .content {
          background: white;
          border-radius: 16px;
          padding: 80px 60px;
          text-align: center;
          max-width: 500px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.05);
          border: 1px solid #e2e8f0;
        }
        
        .icon {
          font-size: 4rem;
          margin-bottom: 30px;
        }
        
        .content h1 {
          font-size: 2.5rem;
          font-weight: 300;
          color: #1e293b;
          margin-bottom: 20px;
        }
        
        .content p {
          color: #64748b;
          font-size: 1.1rem;
          margin-bottom: 30px;
        }
        
        .divider {
          width: 60px;
          height: 2px;
          background: #e2e8f0;
          margin: 40px auto;
        }
        
        .message {
          font-weight: 500;
          color: #1e293b;
        }
        
        .continue-btn {
          background: #1e293b;
          color: white;
          border: none;
          padding: 15px 40px;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          margin-top: 40px;
        }
        
        .continue-btn:hover {
          background: #334155;
          transform: translateY(-1px);
        }
      `
    }
  },
  whatsappTemplates: {
    'modern_whatsapp': {
      name: 'Modern WhatsApp',
      description: 'Professional WhatsApp contact page with chat preview.',
      thumbnail: 'https://placehold.co/400x300/25D366/ffffff?text=Modern+WhatsApp',
      html: `
        <div class="whatsapp-container">
          <div class="whatsapp-content">
            <div class="header-section">
              <div class="whatsapp-logo">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="#25D366">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.516"/>
                </svg>
              </div>
              <h1>Let's Connect on WhatsApp</h1>
              <p>Get instant support and quick responses to your questions</p>
            </div>
            
            <div class="chat-preview">
              <div class="chat-header">
                <div class="profile-info">
                  <div class="profile-avatar">J</div>
                  <div class="profile-details">
                    <h3>Jassi Support</h3>
                    <span class="status">Online now</span>
                  </div>
                </div>
                <div class="chat-actions">
                  <span class="active-indicator"></span>
                </div>
              </div>
              
              <div class="chat-messages">
                <div class="message received">
                  <div class="message-content">
                    <p>Hi there! 👋 How can I help you today?</p>
                    <span class="message-time">2:30 PM</span>
                  </div>
                </div>
                <div class="message sent">
                  <div class="message-content">
                    <p>I need help with my order</p>
                    <span class="message-time">2:31 PM</span>
                  </div>
                </div>
                <div class="message received">
                  <div class="message-content">
                    <p>I'd be happy to help! Let me check that for you right away 🔍</p>
                    <span class="message-time">2:31 PM</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="features-grid">
              <div class="feature-item">
                <div class="feature-icon">⚡</div>
                <h3>Instant Replies</h3>
                <p>Get responses within minutes</p>
              </div>
              <div class="feature-item">
                <div class="feature-icon">🔒</div>
                <h3>Secure Chat</h3>
                <p>End-to-end encrypted messages</p>
              </div>
              <div class="feature-item">
                <div class="feature-icon">📱</div>
                <h3>Mobile Friendly</h3>
                <p>Chat from anywhere, anytime</p>
              </div>
            </div>
            
            <div class="cta-section">
              <a href="https://wa.me/1234567890" class="whatsapp-button">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.516"/>
                </svg>
                Start WhatsApp Chat
              </a>
              <p class="privacy-note">Your privacy is protected. We don't share your information.</p>
            </div>
          </div>
        </div>
      `,
      css: `
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        .whatsapp-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          font-family: 'Inter', sans-serif;
        }
        
        .whatsapp-content {
          background: white;
          border-radius: 20px;
          padding: 60px;
          max-width: 800px;
          width: 100%;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        }
        
        .header-section {
          text-align: center;
          margin-bottom: 50px;
        }
        
        .whatsapp-logo {
          margin-bottom: 20px;
        }
        
        .header-section h1 {
          font-size: 2.5rem;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 10px;
        }
        
        .header-section p {
          font-size: 1.2rem;
          color: #64748b;
        }
        
        .chat-preview {
          background: #f8fafc;
          border-radius: 16px;
          margin-bottom: 40px;
          overflow: hidden;
          box-shadow: 0 4px 6px rgba(0,0,0,0.05);
        }
        
        .chat-header {
          background: #25D366;
          padding: 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: white;
        }
        
        .profile-info {
          display: flex;
          align-items: center;
          gap: 15px;
        }
        
        .profile-avatar {
          width: 50px;
          height: 50px;
          background: white;
          color: #25D366;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          font-size: 1.2rem;
        }
        
        .profile-details h3 {
          font-size: 1.1rem;
          margin-bottom: 2px;
        }
        
        .status {
          font-size: 0.9rem;
          opacity: 0.9;
        }
        
        .active-indicator {
          width: 12px;
          height: 12px;
          background: #4ade80;
          border-radius: 50%;
          border: 2px solid white;
        }
        
        .chat-messages {
          padding: 30px;
        }
        
        .message {
          margin-bottom: 20px;
          display: flex;
        }
        
        .message.received {
          justify-content: flex-start;
        }
        
        .message.sent {
          justify-content: flex-end;
        }
        
        .message-content {
          max-width: 70%;
          padding: 12px 18px;
          border-radius: 18px;
          position: relative;
        }
        
        .message.received .message-content {
          background: #e2e8f0;
          color: #1e293b;
        }
        
        .message.sent .message-content {
          background: #25D366;
          color: white;
        }
        
        .message-content p {
          margin-bottom: 5px;
          font-size: 0.95rem;
        }
        
        .message-time {
          font-size: 0.8rem;
          opacity: 0.7;
        }
        
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 30px;
          margin-bottom: 40px;
        }
        
        .feature-item {
          text-align: center;
          padding: 30px 20px;
          background: #f8fafc;
          border-radius: 16px;
          border: 1px solid #e2e8f0;
        }
        
        .feature-icon {
          font-size: 2rem;
          margin-bottom: 15px;
        }
        
        .feature-item h3 {
          color: #1e293b;
          font-size: 1.1rem;
          margin-bottom: 10px;
        }
        
        .feature-item p {
          color: #64748b;
          font-size: 0.95rem;
        }
        
        .cta-section {
          text-align: center;
        }
        
        .whatsapp-button {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          background: #25D366;
          color: white;
          text-decoration: none;
          padding: 18px 40px;
          border-radius: 50px;
          font-size: 1.2rem;
          font-weight: 600;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(37, 211, 102, 0.3);
        }
        
        .whatsapp-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(37, 211, 102, 0.4);
        }
        
        .privacy-note {
          margin-top: 15px;
          color: #64748b;
          font-size: 0.9rem;
        }
        
        @media (max-width: 768px) {
          .whatsapp-content {
            padding: 40px 20px;
          }
          
          .header-section h1 {
            font-size: 2rem;
          }
          
          .features-grid {
            grid-template-columns: 1fr;
          }
          
          .chat-messages {
            padding: 20px;
          }
        }
      `
    },
    'simple_whatsapp': {
      name: 'Simple WhatsApp',
      description: 'Clean and simple WhatsApp redirect page.',
      thumbnail: 'https://placehold.co/400x300/ffffff/25D366?text=Simple+WhatsApp',
      html: `
        <div class="simple-whatsapp">
          <div class="content">
            <div class="icon">💬</div>
            <h1>Let's Chat on WhatsApp</h1>
            <p>Get instant support and quick answers to your questions</p>
            <a href="https://wa.me/1234567890" class="chat-button">
              <span class="button-icon">📱</span>
              Open WhatsApp Chat
            </a>
            <div class="benefits">
              <div class="benefit">✓ Instant responses</div>
              <div class="benefit">✓ Personal support</div>
              <div class="benefit">✓ Available 24/7</div>
            </div>
          </div>
        </div>
      `,
      css: `
        .simple-whatsapp {
          min-height: 100vh;
          background: #f0f9ff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Inter', sans-serif;
          padding: 20px;
        }
        
        .content {
          background: white;
          border-radius: 20px;
          padding: 60px;
          text-align: center;
          max-width: 500px;
          width: 100%;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }
        
        .icon {
          font-size: 4rem;
          margin-bottom: 30px;
        }
        
        .content h1 {
          font-size: 2.2rem;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 15px;
        }
        
        .content p {
          color: #64748b;
          font-size: 1.1rem;
          margin-bottom: 40px;
          line-height: 1.6;
        }
        
        .chat-button {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          background: #25D366;
          color: white;
          text-decoration: none;
          padding: 18px 40px;
          border-radius: 50px;
          font-size: 1.1rem;
          font-weight: 600;
          transition: all 0.3s ease;
          margin-bottom: 40px;
          box-shadow: 0 4px 15px rgba(37, 211, 102, 0.3);
        }
        
        .chat-button:hover {
          background: #22c55e;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(37, 211, 102, 0.4);
        }
        
        .button-icon {
          font-size: 1.2rem;
        }
        
        .benefits {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        
        .benefit {
          color: #059669;
          font-weight: 500;
          font-size: 1rem;
        }
        
        @media (max-width: 768px) {
          .content {
            padding: 40px 20px;
          }
          
          .content h1 {
            font-size: 1.8rem;
          }
        }
      `
    }
  },

  productOfferTemplates: {
    'premium_offer': {
      name: 'Premium Product Offer',
      description: 'High-converting product offer page with pricing and features.',
      thumbnail: 'https://placehold.co/400x300/8b5cf6/ffffff?text=Premium+Offer',
      html: `
        <div class="premium-offer">
          <div class="offer-header">
            <div class="urgency-banner">
              <span class="urgency-icon">🔥</span>
              <span>Limited Time Offer - Only 48 Hours Left!</span>
            </div>
            <h1>Unlock Your Business Potential</h1>
            <p class="subtitle">The complete system that's helped 10,000+ entrepreneurs scale their business</p>
          </div>
          
          <div class="offer-grid">
            <div class="product-showcase">
              <div class="product-image">
                <img src="https://placehold.co/500x400/8b5cf6/ffffff?text=Premium+Product" alt="Premium Product">
                <div class="product-badge">BESTSELLER</div>
              </div>
              
              <div class="product-features">
                <h3>What You Get:</h3>
                <div class="feature-list">
                  <div class="feature">
                    <span class="feature-icon">📚</span>
                    <div class="feature-text">
                      <h4>Complete Training Course</h4>
                      <p>50+ video lessons covering everything you need</p>
                    </div>
                  </div>
                  <div class="feature">
                    <span class="feature-icon">🛠️</span>
                    <div class="feature-text">
                      <h4>Premium Tools & Templates</h4>
                      <p>Ready-to-use resources worth $2,000</p>
                    </div>
                  </div>
                  <div class="feature">
                    <span class="feature-icon">👥</span>
                    <div class="feature-text">
                      <h4>Exclusive Community Access</h4>
                      <p>Connect with like-minded entrepreneurs</p>
                    </div>
                  </div>
                  <div class="feature">
                    <span class="feature-icon">🎯</span>
                    <div class="feature-text">
                      <h4>1-on-1 Coaching Session</h4>
                      <p>Personal guidance from industry experts</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="pricing-section">
              <div class="pricing-card">
                <div class="price-header">
                  <div class="original-price">
                    <span class="price-label">Regular Price:</span>
                    <span class="old-price">₹9,999</span>
                  </div>
                  <div class="current-price">
                    <span class="price-label">Today Only:</span>
                    <span class="new-price">₹2,499</span>
                  </div>
                  <div class="savings">You Save ₹7,500 (75%)</div>
                </div>
                
                <div class="bonus-section">
                  <h4>🎁 Exclusive Bonuses (Worth ₹3,000)</h4>
                  <ul class="bonus-list">
                    <li>✓ 30-Day Money Back Guarantee</li>
                    <li>✓ Lifetime Updates</li>
                    <li>✓ Priority Support</li>
                    <li>✓ Mobile App Access</li>
                  </ul>
                </div>
                
                <div class="countdown-timer">
                  <div class="timer-label">Offer Expires In:</div>
                  <div class="timer-display">
                    <div class="time-unit">
                      <span class="time-number">23</span>
                      <span class="time-label">Hours</span>
                    </div>
                    <div class="time-unit">
                      <span class="time-number">45</span>
                      <span class="time-label">Minutes</span>
                    </div>
                    <div class="time-unit">
                      <span class="time-number">12</span>
                      <span class="time-label">Seconds</span>
                    </div>
                  </div>
                </div>
                
                <button class="buy-button">
                  <span class="button-text">Get Instant Access Now</span>
                  <span class="button-subtext">Secure Payment • 256-bit SSL</span>
                </button>
                
                <div class="guarantee-badge">
                  <span class="badge-icon">🛡️</span>
                  <span>30-Day Money Back Guarantee</span>
                </div>
              </div>
            </div>
          </div>
          
          <div class="testimonials-section">
            <h3>What Our Customers Say</h3>
            <div class="testimonials-grid">
              <div class="testimonial">
                <div class="testimonial-content">
                  <p>"This system completely transformed my business. I saw results within the first week!"</p>
                  <div class="testimonial-author">
                    <strong>Sarah Johnson</strong>
                    <span>CEO, TechStart</span>
                  </div>
                </div>
                <div class="testimonial-rating">⭐⭐⭐⭐⭐</div>
              </div>
              <div class="testimonial">
                <div class="testimonial-content">
                  <p>"The best investment I've made for my business. ROI was incredible!"</p>
                  <div class="testimonial-author">
                    <strong>Mike Chen</strong>
                    <span>Founder, GrowthCo</span>
                  </div>
                </div>
                <div class="testimonial-rating">⭐⭐⭐⭐⭐</div>
              </div>
            </div>
          </div>
        </div>
      `,
      css: `
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        .premium-offer {
          font-family: 'Inter', sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          padding: 20px;
        }
        
        .offer-header {
          text-align: center;
          color: white;
          margin-bottom: 50px;
        }
        
        .urgency-banner {
          background: #ef4444;
          color: white;
          padding: 12px 30px;
          border-radius: 50px;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-weight: 600;
          margin-bottom: 30px;
          animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        
        .offer-header h1 {
          font-size: 3.5rem;
          font-weight: 800;
          margin-bottom: 20px;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
        }
        
        .subtitle {
          font-size: 1.3rem;
          opacity: 0.9;
          max-width: 600px;
          margin: 0 auto;
        }
        
        .offer-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          max-width: 1400px;
          margin: 0 auto;
        }
        
        .product-showcase {
          background: white;
          border-radius: 20px;
          padding: 40px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        }
        
        .product-image {
          position: relative;
          margin-bottom: 30px;
          border-radius: 16px;
          overflow: hidden;
        }
        
        .product-image img {
          width: 100%;
          height: auto;
          display: block;
        }
        
        .product-badge {
          position: absolute;
          top: 20px;
          right: 20px;
          background: #f59e0b;
          color: white;
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 0.9rem;
          font-weight: 700;
        }
        
        .product-features h3 {
          color: #1e293b;
          font-size: 1.5rem;
          margin-bottom: 25px;
        }
        
        .feature-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        
        .feature {
          display: flex;
          align-items: flex-start;
          gap: 15px;
        }
        
        .feature-icon {
          font-size: 1.5rem;
          flex-shrink: 0;
        }
        
        .feature-text h4 {
          color: #1e293b;
          font-size: 1.1rem;
          margin-bottom: 5px;
        }
        
        .feature-text p {
          color: #64748b;
          font-size: 0.95rem;
        }
        
        .pricing-section {
          background: white;
          border-radius: 20px;
          padding: 40px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
          height: fit-content;
        }
        
        .pricing-card {
          text-align: center;
        }
        
        .price-header {
          margin-bottom: 30px;
        }
        
        .original-price {
          margin-bottom: 10px;
        }
        
        .price-label {
          color: #64748b;
          font-size: 0.9rem;
          display: block;
          margin-bottom: 5px;
        }
        
        .old-price {
          font-size: 1.5rem;
          color: #ef4444;
          text-decoration: line-through;
          font-weight: 500;
        }
        
        .current-price {
          margin-bottom: 15px;
        }
        
        .new-price {
          font-size: 3rem;
          color: #10b981;
          font-weight: 800;
        }
        
        .savings {
          background: #dcfce7;
          color: #166534;
          padding: 10px 20px;
          border-radius: 25px;
          font-weight: 600;
          display: inline-block;
        }
        
        .bonus-section {
          margin: 30px 0;
          padding: 25px;
          background: #f8fafc;
          border-radius: 16px;
          border: 1px solid #e2e8f0;
        }
        
        .bonus-section h4 {
          color: #1e293b;
          margin-bottom: 15px;
        }
        
        .bonus-list {
          list-style: none;
          padding: 0;
        }
        
        .bonus-list li {
          color: #059669;
          margin-bottom: 8px;
          font-weight: 500;
        }
        
        .countdown-timer {
          margin: 30px 0;
          padding: 25px;
          background: #fef3c7;
          border-radius: 16px;
          border: 1px solid #f59e0b;
        }
        
        .timer-label {
          color: #92400e;
          font-weight: 600;
          margin-bottom: 15px;
        }
        
        .timer-display {
          display: flex;
          justify-content: center;
          gap: 20px;
        }
        
        .time-unit {
          background: white;
          padding: 15px;
          border-radius: 12px;
          min-width: 60px;
        }
        
        .time-number {
          display: block;
          font-size: 1.5rem;
          font-weight: 800;
          color: #1e293b;
        }
        
        .time-label {
          font-size: 0.8rem;
          color: #64748b;
          text-transform: uppercase;
        }
        
        .buy-button {
          background: linear-gradient(135deg, #8b5cf6, #a855f7);
          color: white;
          border: none;
          padding: 20px 40px;
          border-radius: 50px;
          font-size: 1.2rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
          margin: 30px 0;
          box-shadow: 0 4px 15px rgba(139, 92, 246, 0.4);
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        .buy-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(139, 92, 246, 0.6);
        }
        
        .button-text {
          display: block;
          margin-bottom: 5px;
        }
        
        .button-subtext {
          font-size: 0.8rem;
          opacity: 0.9;
          font-weight: 400;
          text-transform: none;
          letter-spacing: 0;
        }
        
        .guarantee-badge {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          color: #059669;
          font-weight: 600;
          font-size: 0.95rem;
        }
        
        .testimonials-section {
          background: white;
          border-radius: 20px;
          padding: 50px;
          margin-top: 50px;
          max-width: 1400px;
          margin-left: auto;
          margin-right: auto;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        }
        
        .testimonials-section h3 {
          text-align: center;
          color: #1e293b;
          font-size: 2rem;
          margin-bottom: 40px;
        }
        
        .testimonials-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
        }
        
        .testimonial {
          background: #f8fafc;
          padding: 30px;
          border-radius: 16px;
          border: 1px solid #e2e8f0;
        }
        
        .testimonial-content p {
          font-size: 1.1rem;
          color: #1e293b;
          margin-bottom: 20px;
          font-style: italic;
        }
        
        .testimonial-author strong {
          color: #1e293b;
          display: block;
          margin-bottom: 5px;
        }
        
        .testimonial-author span {
          color: #64748b;
          font-size: 0.9rem;
        }
        
        .testimonial-rating {
          margin-top: 15px;
          font-size: 1.2rem;
        }
        
        @media (max-width: 1024px) {
          .offer-grid {
            grid-template-columns: 1fr;
          }
          
          .testimonials-grid {
            grid-template-columns: 1fr;
          }
        }
        
        @media (max-width: 768px) {
          .offer-header h1 {
            font-size: 2.5rem;
          }
          
          .product-showcase,
          .pricing-section,
          .testimonials-section {
            padding: 30px 20px;
          }
          
          .timer-display {
            flex-wrap: wrap;
            gap: 10px;
          }
        }
      `
    },
    'simple_offer': {
      name: 'Simple Product Offer',
      description: 'Clean and straightforward product offer page.',
      thumbnail: 'https://placehold.co/400x300/ffffff/1e293b?text=Simple+Offer',
      html: `
        <div class="simple-offer">
          <div class="offer-container">
            <div class="offer-content">
              <h1>Premium Business Course</h1>
              <p class="description">Master the skills that will transform your business and accelerate your success</p>
              
              <div class="product-image">
                <img src="https://placehold.co/600x400/3b82f6/ffffff?text=Premium+Course" alt="Premium Course">
              </div>
              
              <div class="pricing">
                <div class="price-container">
                  <span class="original-price">₹4,999</span>
                  <span class="current-price">₹1,999</span>
                  <span class="discount">60% OFF</span>
                </div>
              </div>
              
              <ul class="features">
                <li>✓ 20+ Hours of Video Content</li>
                <li>✓ Downloadable Resources</li>
                <li>✓ Certificate of Completion</li>
                <li>✓ 30-Day Money Back Guarantee</li>
              </ul>
              
              <button class="purchase-btn">Purchase Now</button>
              
              <div class="trust-indicators">
                <span class="trust-item">🔒 Secure Payment</span>
                <span class="trust-item">⚡ Instant Access</span>
                <span class="trust-item">💯 Satisfaction Guaranteed</span>
              </div>
            </div>
          </div>
        </div>
      `,
      css: `
        .simple-offer {
          min-height: 100vh;
          background: #f8fafc;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          font-family: 'Inter', sans-serif;
        }
        
        .offer-container {
          background: white;
          border-radius: 20px;
          padding: 60px;
          max-width: 800px;
          width: 100%;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          text-align: center;
        }
        
        .offer-content h1 {
          font-size: 2.5rem;
          font-weight: 800;
          color: #1e293b;
          margin-bottom: 20px;
        }
        
        .description {
          font-size: 1.2rem;
          color: #64748b;
          margin-bottom: 40px;
          line-height: 1.6;
        }
        
        .product-image {
          margin-bottom: 40px;
        }
        
        .product-image img {
          width: 100%;
          max-width: 500px;
          height: auto;
          border-radius: 16px;
          box-shadow: 0 8px 25px rgba(0,0,0,0.1);
        }
        
        .pricing {
          margin-bottom: 30px;
        }
        
        .price-container {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 15px;
          flex-wrap: wrap;
        }
        
        .original-price {
          font-size: 1.5rem;
          color: #ef4444;
          text-decoration: line-through;
          font-weight: 500;
        }
        
        .current-price {
          font-size: 3rem;
          color: #3b82f6;
          font-weight: 800;
        }
        
        .discount {
          background: #ef4444;
          color: white;
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 0.9rem;
          font-weight: 700;
        }
        
        .features {
          list-style: none;
          padding: 0;
          margin: 40px 0;
          text-align: left;
          max-width: 400px;
          margin-left: auto;
          margin-right: auto;
        }
        
        .features li {
          color: #059669;
          font-weight: 500;
          margin-bottom: 12px;
          font-size: 1.1rem;
        }
        
        .purchase-btn {
          background: linear-gradient(135deg, #3b82f6, #1d4ed8);
          color: white;
          border: none;
          padding: 18px 50px;
          border-radius: 50px;
          font-size: 1.2rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
          margin: 30px 0;
          box-shadow: 0 4px 15px rgba(59, 130, 246, 0.3);
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        .purchase-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(59, 130, 246, 0.5);
        }
        
        .trust-indicators {
          display: flex;
          justify-content: center;
          gap: 30px;
          flex-wrap: wrap;
          margin-top: 30px;
        }
        
        .trust-item {
          color: #64748b;
          font-size: 0.95rem;
          font-weight: 500;
        }
        
        @media (max-width: 768px) {
          .offer-container {
            padding: 40px 20px;
          }
          
          .offer-content h1 {
            font-size: 2rem;
          }
          
          .price-container {
            flex-direction: column;
            gap: 10px;
          }
          
          .trust-indicators {
            flex-direction: column;
            gap: 15px;
          }
        }
      `
    }
  },

  miscTemplates: {
    'professional_blank': {
      name: 'Professional Blank',
      description: 'A professional blank canvas with modern design elements.',
      thumbnail: 'https://placehold.co/400x300/6366f1/ffffff?text=Professional+Blank',
      html: `
        <div class="professional-blank">
          <div class="blank-container">
            <div class="content-area">
              <div class="header-section">
                <h1>Welcome to Your Canvas</h1>
                <p>Start building something amazing</p>
              </div>
              
              <div class="feature-grid">
                <div class="feature-card">
                  <div class="feature-icon">🎨</div>
                  <h3>Design</h3>
                  <p>Create beautiful layouts with ease</p>
                </div>
                <div class="feature-card">
                  <div class="feature-icon">⚡</div>
                  <h3>Fast</h3>
                  <p>Lightning fast performance</p>
                </div>
                <div class="feature-card">
                  <div class="feature-icon">📱</div>
                  <h3>Responsive</h3>
                  <p>Works on all devices</p>
                </div>
              </div>
              
              <div class="cta-section">
                <button class="primary-btn">Get Started</button>
                <button class="secondary-btn">Learn More</button>
              </div>
            </div>
          </div>
        </div>
      `,
      css: `
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        .professional-blank {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          font-family: 'Inter', sans-serif;
        }
        
        .blank-container {
          background: white;
          border-radius: 20px;
          padding: 60px;
          max-width: 1000px;
          width: 100%;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        }
        
        .content-area {
          text-align: center;
        }
        
        .header-section {
          margin-bottom: 50px;
        }
        
        .header-section h1 {
          font-size: 3rem;
          font-weight: 800;
          color: #1e293b;
          margin-bottom: 15px;
        }
        
        .header-section p {
          font-size: 1.3rem;
          color: #64748b;
        }
        
        .feature-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 30px;
          margin-bottom: 50px;
        }
        
        .feature-card {
          background: #f8fafc;
          padding: 40px 30px;
          border-radius: 16px;
          border: 1px solid #e2e8f0;
          transition: all 0.3s ease;
        }
        
        .feature-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }
        
        .feature-icon {
          font-size: 3rem;
          margin-bottom: 20px;
        }
        
        .feature-card h3 {
          color: #1e293b;
          font-size: 1.3rem;
          margin-bottom: 15px;
        }
        
        .feature-card p {
          color: #64748b;
          font-size: 1rem;
        }
        
        .cta-section {
          display: flex;
          gap: 20px;
          justify-content: center;
          flex-wrap: wrap;
        }
        
        .primary-btn {
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          color: white;
          border: none;
          padding: 15px 40px;
          border-radius: 50px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(99, 102, 241, 0.3);
        }
        
        .primary-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(99, 102, 241, 0.5);
        }
        
        .secondary-btn {
          background: white;
          color: #6366f1;
          border: 2px solid #6366f1;
          padding: 15px 40px;
          border-radius: 50px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .secondary-btn:hover {
          background: #6366f1;
          color: white;
          transform: translateY(-2px);
        }
        
        @media (max-width: 768px) {
          .blank-container {
            padding: 40px 20px;
          }
          
          .header-section h1 {
            font-size: 2.2rem;
          }
          
          .feature-grid {
            grid-template-columns: 1fr;
          }
          
          .cta-section {
            flex-direction: column;
            align-items: center;
          }
          
          .primary-btn, .secondary-btn {
            width: 100%;
            max-width: 300px;
          }
        }
      `
    },
    'minimal_blank': {
      name: 'Minimal Blank',
      description: 'A clean, minimal starting point for your content.',
      thumbnail: 'https://placehold.co/400x300/ffffff/1e293b?text=Minimal+Blank',
      html: `
        <div class="minimal-blank">
          <div class="content">
            <h1>Start Here</h1>
            <p>Your journey begins with a single step</p>
            <div class="divider"></div>
            <button class="action-btn">Begin</button>
          </div>
        </div>
      `,
      css: `
        .minimal-blank {
          min-height: 100vh;
          background: #f8fafc;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Inter', sans-serif;
        }
        
        .content {
          text-align: center;
          padding: 80px 60px;
          background: white;
          border-radius: 16px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.05);
          border: 1px solid #e2e8f0;
          max-width: 500px;
        }
        
        .content h1 {
          font-size: 2.5rem;
          font-weight: 300;
          color: #1e293b;
          margin-bottom: 20px;
        }
        
        .content p {
          color: #64748b;
          font-size: 1.1rem;
          margin-bottom: 40px;
        }
        
        .divider {
          width: 60px;
          height: 2px;
          background: #e2e8f0;
          margin: 0 auto 40px;
        }
        
        .action-btn {
          background: #1e293b;
          color: white;
          border: none;
          padding: 15px 40px;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .action-btn:hover {
          background: #334155;
          transform: translateY(-1px);
        }
      `
    }
  },

appointmentTemplates: {
'professional_appointment': {
  name: 'Professional Appointment',
  description: 'Comprehensive appointment booking with calendar integration and API.',
  thumbnail: 'https://placehold.co/400x300/3b82f6/ffffff?text=Professional+Booking',
  html: `
    <div class="appointment-booking">
      <div class="booking-container">
        <div class="booking-header">
          <h1>Schedule Your Consultation</h1>
          <p>Choose a convenient time for your personalized session</p>
        </div>
        
        <div class="booking-grid">
          <div class="calendar-section">
            <div class="calendar-header">
              <h3>Select Date & Time</h3>
              <div class="month-navigation">
                <button class="nav-btn prev" id="prevMonth">‹</button>
                <span class="current-month" id="currentMonth">Loading...</span>
                <button class="nav-btn next" id="nextMonth">›</button>
              </div>
            </div>
            
            <div class="calendar-container">
              <div class="calendar-weekdays">
                <div class="weekday">Sun</div>
                <div class="weekday">Mon</div>
                <div class="weekday">Tue</div>
                <div class="weekday">Wed</div>
                <div class="weekday">Thu</div>
                <div class="weekday">Fri</div>
                <div class="weekday">Sat</div>
              </div>
              <div class="calendar-days" id="calendarDays">
                <!-- Days will be populated by JavaScript -->
              </div>
            </div>

            <div class="coach-info" id="coachInfo" style="display: none;">
              <h4>🏃‍♂️ Coach Information</h4>
              <p><strong>Coach ID:</strong> <span id="displayCoachId">Loading...</span></p>
              <p><strong>Timezone:</strong> <span id="coachTimezone">Asia/Kolkata</span></p>
              <p><strong>Session Duration:</strong> <span id="sessionDuration">30</span> minutes</p>
              <div class="working-hours" id="workingHours"></div>
            </div>
          </div>
          
          <div class="details-section">
            <div class="api-status" id="apiStatus" style="display: none;">
              <div class="status-message" id="statusMessage"></div>
            </div>

            <div class="time-slots-section">
              <h4>Available Slots - <span id="selectedDateDisplay">Select a date</span></h4>
              <div class="day-info" id="dayInfo" style="display: none;">
                <p id="daySchedule"></p>
              </div>
              <div class="slots-container" id="slotsContainer">
                <p class="no-slots-msg">📅 Please select a date to view available slots</p>
              </div>
            </div>

            <div class="booking-form-section" id="bookingForm" style="display: none;">
              <h4>📋 Booking Details</h4>
              
              <div class="selected-slot-info" id="selectedSlotInfo">
                <h5>📋 Selected Appointment</h5>
                <div id="slotDetails"></div>
              </div>
              
              <div class="form-group">
                <label for="leadId">👤 Lead ID *</label>
                <input type="text" id="leadId" placeholder="Enter your Lead ID" required>
              </div>
              
              <div class="form-group">
                <label for="notes">📝 Session Notes</label>
                <textarea id="notes" placeholder="Initial consultation to discuss fitness goals and create a custom workout plan." rows="3"></textarea>
              </div>
              
              <button class="book-now-btn" id="bookNowBtn">
                <span>✅ Confirm Booking</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Success Screen -->
        <div class="success-screen" id="successScreen" style="display: none;">
          <div class="success-icon">✅</div>
          <h2>🎉 Appointment Booked Successfully!</h2>
          <div class="success-details" id="successDetails"></div>
          <button class="book-another-btn" id="bookAnotherBtn">📅 Book Another Appointment</button>
        </div>
      </div>
    </div>
  `,
  css: `
    * { margin: 0; padding: 0; box-sizing: border-box; }
    .appointment-booking { min-height: 100vh; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 1rem; }
    .booking-container { max-width: 1200px; margin: 0 auto; background: white; border-radius: 20px; padding: 50px; box-shadow: 0 25px 50px rgba(0,0,0,0.25); }
    .booking-header { text-align: center; margin-bottom: 50px; }
    .booking-header h1 { font-size: 2.5rem; font-weight: 800; color: #1a202c; margin-bottom: 15px; }
    .booking-header p { font-size: 1.2rem; color: #64748b; }
    .booking-grid { display: grid; grid-template-columns: 40% 60%; gap: 50px; }
    .calendar-section { background: #f8fafc; border-radius: 16px; padding: 30px; border: 1px solid #e2e8f0; }
    .calendar-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; }
    .calendar-header h3 { color: #1e293b; font-size: 1.3rem; }
    .month-navigation { display: flex; align-items: center; gap: 20px; }
    .nav-btn { background: #f7fafc; border: 1px solid #e2e8f0; cursor: pointer; padding: 0.5rem; border-radius: 6px; display: flex; align-items: center; justify-content: center; transition: all 0.2s ease; font-size: 1.2rem; width: 40px; height: 40px; }
    .nav-btn:hover:not(:disabled) { background: #edf2f7; border-color: #cbd5e0; }
    .nav-btn:disabled { opacity: 0.5; cursor: not-allowed; }
    .current-month { font-weight: 600; color: #1e293b; min-width: 120px; text-align: center; }
    .calendar-container { margin-bottom: 20px; }
    .calendar-weekdays { display: grid; grid-template-columns: repeat(7, 1fr); gap: 8px; margin-bottom: 10px; }
    .weekday { text-align: center; padding: 10px 5px; font-weight: 600; color: #64748b; font-size: 0.9rem; }
    .calendar-days { display: grid; grid-template-columns: repeat(7, 1fr); gap: 8px; }
    .calendar-day { aspect-ratio: 1; display: flex; align-items: center; justify-content: center; border-radius: 8px; cursor: pointer; transition: all 0.3s ease; font-weight: 500; border: 1px solid transparent; background: white; color: #1e293b; }
    .calendar-day.available { border-color: #e2e8f0; }
    .calendar-day.available:hover { background: #e0e7ff; border-color: #3b82f6; }
    .calendar-day.selected { background: #3b82f6; color: white; border-color: #3b82f6; }
    .calendar-day.unavailable { color: #a0aec0; text-decoration: line-through; cursor: not-allowed; background: #f1f5f9; }
    .calendar-day.other-month { opacity: 0.3; cursor: not-allowed; }
    .coach-info { background: linear-gradient(135deg, #e6fffa 0%, #f0fff4 100%); border: 2px solid #81e6d9; border-radius: 12px; padding: 1.5rem; margin-top: 1.5rem; font-size: 0.875rem; }
    .coach-info h4 { margin: 0 0 1rem 0; color: #234e52; font-size: 1rem; font-weight: 600; }
    .coach-info p { margin: 0.5rem 0; color: #234e52; font-weight: 500; }
    .working-hours { margin-top: 1rem; }
    .working-hours p { margin: 0.5rem 0 0 0; font-weight: 600; }
    .working-hours ul { margin: 0.5rem 0 0 1rem; color: #234e52; }
    .working-hours li { margin: 0.25rem 0; font-size: 0.8rem; padding: 0.25rem; border-radius: 4px; }
    .working-hours li.today-schedule { background: #c6f6d5; font-weight: 600; }
    .details-section { display: flex; flex-direction: column; gap: 30px; }
    .api-status { padding: 0.75rem 1rem; border-radius: 8px; margin-bottom: 1.5rem; display: none; align-items: center; gap: 0.5rem; font-weight: 500; font-size: 0.875rem; }
    .api-status.loading { background-color: #ebf8ff; color: #3182ce; border: 1px solid #bee3f8; display: flex; }
    .api-status.error { background-color: #fff5f5; color: #e53e3e; border: 1px solid #feb2b2; display: flex; }
    .api-status.success { background-color: #f0fff4; color: #38a169; border: 1px solid #c6f6d5; display: flex; }
    .time-slots-section h4 { color: #2d3748; font-size: 1.1rem; font-weight: 600; margin-bottom: 1rem; }
    .day-info { background: #ebf8ff; border: 1px solid #bee3f8; border-radius: 8px; padding: 0.75rem; margin-bottom: 1rem; display: none; }
    .day-info p { margin: 0; color: #2b6cb0; font-weight: 500; font-size: 0.875rem; }
    .slots-container { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 0.75rem; max-height: 320px; overflow-y: auto; padding: 0.5rem 0; }
    .slot-btn { background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%); border: 2px solid #e2e8f0; padding: 0.875rem 0.5rem; border-radius: 12px; cursor: pointer; font-weight: 600; transition: all 0.3s ease; font-size: 0.875rem; color: #4a5568; }
    .slot-btn:hover { background: linear-gradient(135deg, #edf2f7 0%, #e2e8f0 100%); border-color: #cbd5e0; transform: translateY(-2px); box-shadow: 0 6px 20px rgba(0,0,0,0.15); }
    .slot-btn.selected { background: linear-gradient(135deg, #48bb78 0%, #38a169 100%); color: white; border-color: #48bb78; font-weight: 700; transform: translateY(-3px); box-shadow: 0 8px 25px rgba(72, 187, 120, 0.4); }
    .no-slots-msg { color: #718096; padding: 2rem 1rem; text-align: center; font-style: italic; display: flex; align-items: center; justify-content: center; gap: 0.5rem; background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%); border-radius: 12px; border: 2px solid #e2e8f0; grid-column: 1 / -1; }
    .selected-slot-info { background: linear-gradient(135deg, #e6fffa 0%, #f0fff4 100%); border: 2px solid #48bb78; border-radius: 15px; padding: 1.5rem; margin-bottom: 1.5rem; }
    .selected-slot-info h5 { margin: 0 0 1rem 0; color: #234e52; font-size: 1.1rem; font-weight: 600; }
    .selected-slot-info p { margin: 0.5rem 0; color: #234e52; font-weight: 500; font-size: 0.875rem; }
    .booking-form-section { border-top: 2px solid #e2e8f0; padding-top: 1.5rem; margin-top: 1.5rem; display: none; }
    .booking-form-section h4 { color: #2d3748; font-size: 1.1rem; font-weight: 600; margin-bottom: 1rem; }
    .form-group { display: flex; flex-direction: column; margin-bottom: 1.25rem; }
    .form-group label { font-size: 0.875rem; font-weight: 600; color: #4a5568; margin-bottom: 0.5rem; }
    .form-group input, .form-group textarea { width: 100%; padding: 0.875rem; border: 2px solid #e2e8f0; border-radius: 10px; font-size: 1rem; transition: all 0.2s ease; font-family: inherit; }
    .form-group input:focus, .form-group textarea:focus { outline: none; border-color: #667eea; box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1); }
    .form-group textarea { resize: vertical; min-height: 90px; }
    .book-now-btn { width: 100%; background: linear-gradient(135deg, #48bb78 0%, #38a169 100%); color: white; border: none; padding: 1.125rem; border-radius: 12px; font-size: 1.1rem; font-weight: 600; cursor: pointer; transition: all 0.3s ease; display: flex; align-items: center; justify-content: center; gap: 0.5rem; margin-top: 1.25rem; }
    .book-now-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 8px 25px rgba(72, 187, 120, 0.4); }
    .book-now-btn:disabled { background: #a0aec0; cursor: not-allowed; transform: none; box-shadow: none; }
    .success-screen { text-align: center; padding: 3rem; background: #fff; border-radius: 20px; box-shadow: 0 25px 50px rgba(0,0,0,0.25); max-width: 600px; margin: 0 auto; display: none; }
    .success-icon { font-size: 4rem; margin-bottom: 1.5rem; }
    .success-screen h2 { font-size: 2rem; font-weight: 600; color: #1a202c; margin-bottom: 2rem; }
    .success-details { background: linear-gradient(135deg, #f0fff4 0%, #e6fffa 100%); border: 2px solid #c6f6d5; border-radius: 15px; padding: 2rem; text-align: left; margin-bottom: 2rem; }
    .success-details p { margin: 0.75rem 0; color: #2f855a; line-height: 1.6; font-size: 0.95rem; }
    .success-details p strong { color: #276749; font-weight: 600; }
    .book-another-btn { width: 100%; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; padding: 1.125rem; border-radius: 12px; font-size: 1.1rem; font-weight: 600; cursor: pointer; transition: all 0.3s ease; }
    .book-another-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4); }
    @media (max-width: 900px) { .booking-container { padding: 1.25rem; } .booking-grid { grid-template-columns: 1fr; gap: 30px; } .slots-container { grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); } }
    @media (max-width: 480px) { .booking-container { padding: 1rem; } .booking-header h1 { font-size: 1.8rem; } .slots-container { grid-template-columns: repeat(2, 1fr); } .success-screen { padding: 2rem; } .success-screen h2 { font-size: 1.5rem; } }
  `,
  js: `(function(){window.appointmentState={currentDate:new Date(),selectedDate:null,selectedSlot:null,coachAvailability:null,availableSlots:[],coachId:null};var BASE_URL='https://api.funnelseye.com';var MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];function initializeAppointmentSystem(){window.appointmentState.coachId=localStorage.getItem('coachId')||'68862a5cb68c7496ffbf7d7c';var storedLeadId=localStorage.getItem('leadId')||'';var leadIdInput=document.getElementById('leadId');if(leadIdInput&&storedLeadId){leadIdInput.value=storedLeadId;}setupEventListeners();renderCalendar();fetchCoachAvailability();showCoachInfo();}function setupEventListeners(){var prevBtn=document.getElementById('prevMonth');var nextBtn=document.getElementById('nextMonth');var bookBtn=document.getElementById('bookNowBtn');var anotherBtn=document.getElementById('bookAnotherBtn');if(prevBtn)prevBtn.addEventListener('click',previousMonth);if(nextBtn)nextBtn.addEventListener('click',nextMonth);if(bookBtn)bookBtn.addEventListener('click',bookAppointment);if(anotherBtn)anotherBtn.addEventListener('click',resetForm);}function showCoachInfo(){var coachInfo=document.getElementById('coachInfo');var displayCoachId=document.getElementById('displayCoachId');if(coachInfo)coachInfo.style.display='block';if(displayCoachId)displayCoachId.textContent=window.appointmentState.coachId;}function renderCalendar(){var currentMonthEl=document.getElementById('currentMonth');var calendarDays=document.getElementById('calendarDays');if(!currentMonthEl||!calendarDays){return;}var year=window.appointmentState.currentDate.getFullYear();var month=window.appointmentState.currentDate.getMonth();currentMonthEl.textContent=MONTHS[month]+' '+year;var firstDay=new Date(year,month,1);var lastDay=new Date(year,month+1,0);var daysInMonth=lastDay.getDate();var startingDayOfWeek=firstDay.getDay();calendarDays.innerHTML='';for(var i=0;i<startingDayOfWeek;i++){var emptyDay=document.createElement('div');emptyDay.className='calendar-day other-month';calendarDays.appendChild(emptyDay);}var today=new Date();for(var day=1;day<=daysInMonth;day++){var dayElement=document.createElement('div');dayElement.className='calendar-day';dayElement.textContent=day;var dateObj=new Date(year,month,day);var dateString=dateObj.toISOString().split('T')[0];dayElement.setAttribute('data-date',dateString);if(dateObj<today.setHours(0,0,0,0)){dayElement.classList.add('unavailable');}else{dayElement.classList.add('available');dayElement.addEventListener('click',(function(dateObj){return function(){selectDate(dateObj);};})(dateObj));}if(window.appointmentState.selectedDate&&dateObj.toDateString()===window.appointmentState.selectedDate.toDateString()){dayElement.classList.add('selected');}calendarDays.appendChild(dayElement);}}function previousMonth(){window.appointmentState.currentDate.setMonth(window.appointmentState.currentDate.getMonth()-1);renderCalendar();}function nextMonth(){window.appointmentState.currentDate.setMonth(window.appointmentState.currentDate.getMonth()+1);renderCalendar();}function selectDate(date){window.appointmentState.selectedDate=new Date(date);window.appointmentState.selectedSlot=null;var selectedDateDisplay=document.getElementById('selectedDateDisplay');if(selectedDateDisplay){selectedDateDisplay.textContent=window.appointmentState.selectedDate.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'});}renderCalendar();fetchAvailableSlots(window.appointmentState.selectedDate);hideBookingForm();}function fetchCoachAvailability(){showApiStatus('loading','Fetching coach availability...');fetch(BASE_URL+'/api/coach/'+window.appointmentState.coachId+'/availability',{headers:{'Accept':'application/json','Content-Type':'application/json'}}).then(function(response){if(!response.ok){throw new Error('Failed to fetch availability: '+response.status);}return response.json();}).then(function(result){if(result.success&&result.data){window.appointmentState.coachAvailability=result.data;displayCoachInfo(result.data);hideApiStatus();}else{throw new Error('Invalid availability data received');}}).catch(function(error){showApiStatus('error',error.message);window.appointmentState.coachAvailability={timeZone:'Asia/Kolkata',defaultAppointmentDuration:30,workingHours:[{dayOfWeek:1,startTime:'09:00',endTime:'17:00'},{dayOfWeek:2,startTime:'09:00',endTime:'17:00'},{dayOfWeek:3,startTime:'09:00',endTime:'17:00'},{dayOfWeek:4,startTime:'09:00',endTime:'17:00'},{dayOfWeek:5,startTime:'09:00',endTime:'17:00'}]};displayCoachInfo(window.appointmentState.coachAvailability);setTimeout(function(){hideApiStatus();},3000);});}function fetchAvailableSlots(date){if(!window.appointmentState.coachAvailability||!date)return;showApiStatus('loading','Fetching available slots...');var coachTimeZone=window.appointmentState.coachAvailability.timeZone||"Asia/Kolkata";var year=date.getFullYear();var month=String(date.getMonth()+1).padStart(2,'0');var day=String(date.getDate()).padStart(2,'0');var dateISO=year+'-'+month+'-'+day+'T00:00:00.000Z';var apiUrl=BASE_URL+'/api/coach/'+window.appointmentState.coachId+'/available-slots?date='+dateISO+'&timeZone='+encodeURIComponent(coachTimeZone);fetch(apiUrl,{headers:{'Accept':'application/json','Content-Type':'application/json'}}).then(function(response){if(!response.ok){if(response.status===404){displayAvailableSlots([]);hideApiStatus();return;}throw new Error('API Error '+response.status);}return response.json();}).then(function(result){if(result&&result.success&&Array.isArray(result.slots)){var processedSlots=result.slots.map(function(slot,index){return{id:'slot-'+Date.now()+'-'+index,startTime:slot.startTime,displayTime:formatTimeInTimezone(slot.startTime,coachTimeZone),duration:slot.duration||window.appointmentState.coachAvailability.defaultAppointmentDuration||30,timeZone:coachTimeZone,slotData:slot};});processedSlots.sort(function(a,b){return new Date(a.startTime)-new Date(b.startTime);});window.appointmentState.availableSlots=processedSlots;displayAvailableSlots(processedSlots);}else{var mockSlots=generateMockSlots(date,coachTimeZone);window.appointmentState.availableSlots=mockSlots;displayAvailableSlots(mockSlots);}hideApiStatus();}).catch(function(error){showApiStatus('error',error.message);var mockSlots=generateMockSlots(date,window.appointmentState.coachAvailability.timeZone||'Asia/Kolkata');window.appointmentState.availableSlots=mockSlots;displayAvailableSlots(mockSlots);setTimeout(function(){hideApiStatus();},3000);});}function generateMockSlots(date,timeZone){var slots=[];var times=['09:00','10:00','11:00','14:00','15:00','16:00'];times.forEach(function(time,index){var slotDate=new Date(date);var timeParts=time.split(':');slotDate.setHours(parseInt(timeParts[0]),parseInt(timeParts[1]),0,0);slots.push({id:'mock-slot-'+index,startTime:slotDate.toISOString(),displayTime:time,duration:30,timeZone:timeZone});});return slots;}function displayCoachInfo(availability){var coachTimezone=document.getElementById('coachTimezone');var sessionDuration=document.getElementById('sessionDuration');var workingHours=document.getElementById('workingHours');if(coachTimezone)coachTimezone.textContent=availability.timeZone||'Asia/Kolkata';if(sessionDuration)sessionDuration.textContent=availability.defaultAppointmentDuration||30;if(availability.workingHours&&availability.workingHours.length>0&&workingHours){var dayNames=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];var hoursHtml='<p><strong>📅 Working Schedule:</strong></p><ul>';availability.workingHours.forEach(function(wh){var isToday=wh.dayOfWeek===new Date().getDay();hoursHtml+='<li class="'+(isToday?'today-schedule':'')+'"><strong>'+dayNames[wh.dayOfWeek]+':</strong> '+wh.startTime+' - '+wh.endTime+'</li>';});hoursHtml+='</ul>';workingHours.innerHTML=hoursHtml;}}function displayAvailableSlots(slots){var container=document.getElementById('slotsContainer');var dayInfo=document.getElementById('dayInfo');if(!container)return;if(!window.appointmentState.coachAvailability||!window.appointmentState.coachAvailability.workingHours){container.innerHTML='<p class="no-slots-msg">❌ No working hours configured for this coach.</p>';return;}var selectedDayOfWeek=window.appointmentState.selectedDate?window.appointmentState.selectedDate.getDay():-1;var workingHoursToday=null;for(var i=0;i<window.appointmentState.coachAvailability.workingHours.length;i++){if(window.appointmentState.coachAvailability.workingHours[i].dayOfWeek===selectedDayOfWeek){workingHoursToday=window.appointmentState.coachAvailability.workingHours[i];break;}}if(workingHoursToday&&dayInfo){var daySchedule=document.getElementById('daySchedule');if(daySchedule){daySchedule.innerHTML='🕒 <strong>Today\\'s Schedule:</strong> '+workingHoursToday.startTime+' - '+workingHoursToday.endTime+' ('+window.appointmentState.coachAvailability.timeZone+')';}dayInfo.style.display='block';}else if(dayInfo){dayInfo.style.display='none';}if(!window.appointmentState.selectedDate){container.innerHTML='<p class="no-slots-msg">📅 Please select a date to view available slots</p>';return;}if(!workingHoursToday){container.innerHTML='<p class="no-slots-msg">😴 The coach is not available on this day.</p>';return;}if(slots.length===0){container.innerHTML='<p class="no-slots-msg">😔 No available slots for this day. Please select another date.</p>';return;}var slotsHtml='';slots.forEach(function(slot){slotsHtml+='<button class="slot-btn" data-slot-id="'+slot.id+'">🕐 '+slot.displayTime+'</button>';});container.innerHTML=slotsHtml;var slotButtons=container.querySelectorAll('.slot-btn');slotButtons.forEach(function(button){button.addEventListener('click',function(){var slotId=this.getAttribute('data-slot-id');selectSlot(slotId);});});}function selectSlot(slotId){for(var i=0;i<window.appointmentState.availableSlots.length;i++){if(window.appointmentState.availableSlots[i].id===slotId){window.appointmentState.selectedSlot=window.appointmentState.availableSlots[i];break;}}var slotButtons=document.querySelectorAll('.slot-btn');for(var j=0;j<slotButtons.length;j++){slotButtons[j].classList.remove('selected');}var selectedBtn=document.querySelector('[data-slot-id="'+slotId+'"]');if(selectedBtn){selectedBtn.classList.add('selected');}displaySelectedSlot();showBookingForm();}function displaySelectedSlot(){if(!window.appointmentState.selectedSlot)return;var slotDetails=document.getElementById('slotDetails');if(!slotDetails)return;var coachTimeZone=window.appointmentState.coachAvailability?window.appointmentState.coachAvailability.timeZone:'Asia/Kolkata';var detailsHtml='';detailsHtml+='<p><strong>Coach ID:</strong> '+window.appointmentState.coachId+'</p>';detailsHtml+='<p><strong>📅 Date:</strong> '+formatDateInTimezone(window.appointmentState.selectedSlot.startTime,coachTimeZone)+'</p>';detailsHtml+='<p><strong>🕐 Local Time:</strong> '+window.appointmentState.selectedSlot.displayTime+' ('+coachTimeZone+')</p>';detailsHtml+='<p><strong>⏱️ Duration:</strong> '+window.appointmentState.selectedSlot.duration+' minutes</p>';detailsHtml+='<p><strong>🌍 UTC Time:</strong> '+window.appointmentState.selectedSlot.startTime+'</p>';slotDetails.innerHTML=detailsHtml;}function showBookingForm(){var bookingForm=document.getElementById('bookingForm');if(bookingForm){bookingForm.style.display='block';}}function hideBookingForm(){var bookingForm=document.getElementById('bookingForm');if(bookingForm){bookingForm.style.display='none';}}function bookAppointment(){if(!window.appointmentState.selectedSlot){showApiStatus('error','Please select a time slot.');return;}var leadIdInput=document.getElementById('leadId');if(!leadIdInput||!leadIdInput.value.trim()){showApiStatus('error','Please enter your Lead ID.');return;}var bookBtn=document.getElementById('bookNowBtn');if(bookBtn){bookBtn.disabled=true;bookBtn.innerHTML='<span>⏳ Booking...</span>';}showApiStatus('loading','Booking your appointment...');var coachTimeZone=window.appointmentState.coachAvailability?window.appointmentState.coachAvailability.timeZone:"Asia/Kolkata";var notesInput=document.getElementById('notes');var notes=(notesInput?notesInput.value.trim():'')||"Initial consultation to discuss fitness goals and create a custom workout plan.";var payload={leadId:leadIdInput.value.trim(),startTime:window.appointmentState.selectedSlot.startTime,duration:window.appointmentState.selectedSlot.duration,notes:notes,timeZone:coachTimeZone};fetch(BASE_URL+'/api/coach/'+window.appointmentState.coachId+'/book',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(payload)}).then(function(response){return response.json().then(function(result){return{response:response,result:result};});}).then(function(data){if(data.response.ok&&data.result.success){var appointmentDetails=data.result.appointmentDetails||data.result.data||data.result;showBookingSuccess(appointmentDetails);hideApiStatus();localStorage.setItem('leadId',leadIdInput.value.trim());}else{throw new Error(data.result.message||data.result.error||'Booking failed with status '+data.response.status);}}).catch(function(error){showApiStatus('error',error.message.indexOf('fetch')!==-1?'Network error. Please check your connection and try again.':error.message);}).finally(function(){if(bookBtn){bookBtn.disabled=false;bookBtn.innerHTML='<span>✅ Confirm Booking</span>';}});}function showBookingSuccess(appointmentDetails){var coachTimeZone=window.appointmentState.coachAvailability?window.appointmentState.coachAvailability.timeZone:'Asia/Kolkata';var successDetails=document.getElementById('successDetails');var successScreen=document.getElementById('successScreen');var bookingGrid=document.querySelector('.booking-grid');if(!successDetails||!successScreen)return;var successHtml='';successHtml+='<p><strong>Appointment ID:</strong> '+(appointmentDetails._id||appointmentDetails.id||'Generated')+'</p>';successHtml+='<p><strong>Coach ID:</strong> '+(appointmentDetails.coachId||window.appointmentState.coachId)+'</p>';successHtml+='<p><strong>Lead ID:</strong> '+appointmentDetails.leadId+'</p>';successHtml+='<p><strong>Date:</strong> '+formatDateInTimezone(appointmentDetails.startTime,coachTimeZone)+'</p>';successHtml+='<p><strong>Time:</strong> '+formatTimeInTimezone(appointmentDetails.startTime,coachTimeZone)+' ('+coachTimeZone+')</p>';successHtml+='<p><strong>Duration:</strong> '+appointmentDetails.duration+' minutes</p>';successHtml+='<p><strong>Status:</strong> ✅ Confirmed</p>';successHtml+='<p><strong>UTC Time:</strong> '+appointmentDetails.startTime+'</p>';if(appointmentDetails.notes){successHtml+='<p><strong>Notes:</strong> '+appointmentDetails.notes+'</p>';}successDetails.innerHTML=successHtml;if(bookingGrid)bookingGrid.style.display='none';successScreen.style.display='block';}function resetForm(){var bookingGrid=document.querySelector('.booking-grid');var successScreen=document.getElementById('successScreen');var notesInput=document.getElementById('notes');if(bookingGrid)bookingGrid.style.display='grid';if(successScreen)successScreen.style.display='none';if(notesInput)notesInput.value='';window.appointmentState.selectedSlot=null;hideBookingForm();hideApiStatus();if(window.appointmentState.selectedDate&&window.appointmentState.coachAvailability){fetchAvailableSlots(window.appointmentState.selectedDate);}}function showApiStatus(type,message){var statusEl=document.getElementById('apiStatus');var messageEl=document.getElementById('statusMessage');if(!statusEl||!messageEl)return;statusEl.className='api-status '+type;var icon='';if(type==='loading')icon='⏳ ';if(type==='error')icon='❌ ';if(type==='success')icon='✅ ';messageEl.innerHTML=icon+message;}function hideApiStatus(){var statusEl=document.getElementById('apiStatus');if(statusEl){statusEl.style.display='none';}}function formatTimeInTimezone(utcTimeString,targetTimezone){if(!utcTimeString||!targetTimezone)return '';try{var utcDate=new Date(utcTimeString);if(isNaN(utcDate.getTime())){return '';}return utcDate.toLocaleTimeString('en-US',{timeZone:targetTimezone,hour:'2-digit',minute:'2-digit',hour12:true});}catch(error){return utcTimeString;}}function formatDateInTimezone(utcTimeString,targetTimezone){if(!utcTimeString||!targetTimezone)return '';try{var utcDate=new Date(utcTimeString);if(isNaN(utcDate.getTime())){return '';}return utcDate.toLocaleDateString('en-US',{timeZone:targetTimezone,weekday:'long',year:'numeric',month:'long',day:'numeric'});}catch(error){return '';}}window.selectSlot=selectSlot;window.initializeBookingSystem=initializeAppointmentSystem;if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',initializeAppointmentSystem);}else{initializeAppointmentSystem();}})();`
},
  "coach_appointment_booking_v7_final": {
    "name": "Final Professional Coach Booking (v7 - Display Settings)",
    "description": "The final booking system, now displaying coach-specific settings like duration, buffer time, and timezone in the left info panel after fetching the data.",
    "thumbnail": "https://placehold.co/400x300/3B82F6/ffffff?text=Final+Booking+v7",
    "html": "<div class=\"pro-booking-page\"><div class=\"pro-booking-container\"><div class=\"info-panel\"><div class=\"info-content\"><h2>Unlock Your Potential</h2><p>Book a complimentary strategy session to discover our proven system for building a successful, profitable coaching business.</p><div class=\"info-features\"><div class=\"feature-item\"><div class=\"feature-icon\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 2L2 7v10c0 5.55 3.84 10 9 11 5.16-1 9-5.45 9-11V7l-10-5z\"/><path d=\"m9 12 2 2 4-4\"/></svg></div><span>Personalized 1-on-1 Strategy</span></div><div class=\"feature-item\"><div class=\"feature-icon\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 3v18h18\"/><path d=\"m19 9-5 5-4-4-3 3\"/></svg></div><span>Proven Growth Systems</span></div><div class=\"feature-item\"><div class=\"feature-icon\"><svg viewBox=\"0 0 24 24\"><path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"m22 21-2-2\"/></svg></div><span>Elite Community Access</span></div></div><hr class=\"info-divider\"><h4 class=\"info-subtitle\">Coach Settings</h4><div class=\"info-features\"><div class=\"feature-item\"><div class=\"feature-icon\"><svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><polyline points=\"12 6 12 12 16 14\"></polyline></svg></div><span>Duration: <strong id=\"infoDuration\">--</strong> min</span></div><div class=\"feature-item\"><div class=\"feature-icon\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 2h.01\"></path><path d=\"M6.34 7.34l.01-.01\"></path><path d=\"M17.66 7.34l-.01-.01\"></path><path d=\"M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20z\"></path><path d=\"M12 12l-4-4\"></path></svg></div><span>Buffer: <strong id=\"infoBuffer\">--</strong> min</span></div><div class=\"feature-item\"><div class=\"feature-icon\"><svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"M2 12h20\"></path><path d=\"M12 2a15.3 15.3 0 0 1 4 18 15.3 15.3 0 0 1-8 0 15.3 15.3 0 0 1 4-18z\"></path></svg></div><span>Timezone: <strong id=\"infoTimezone\">--</strong></span></div></div></div><div class=\"info-footer\"><p>&copy; 2025 Coach Connect</p></div></div><div class=\"booking-panel\"><div class=\"api-status\" id=\"apiStatus\"></div><div class=\"step-indicator\" id=\"stepIndicator\"><div class=\"indicator-line\"></div><div class=\"indicator-item active\" data-step=\"1\"><span>1</span><p>Time</p></div><div class=\"indicator-item\" data-step=\"2\"><span>2</span><p>Details</p></div><div class=\"indicator-item\" data-step=\"3\"><span>3</span><p>Assess</p></div><div class=\"indicator-item\" data-step=\"4\"><span><svg viewBox=\"0 0 24 24\"><path d=\"M20 6 9 17l-5-5\"/></svg></span><p>Done</p></div></div><div class=\"step-content\" id=\"step1\" data-step=\"1\"><div class=\"step-header\"><h3>Select a Date & Time</h3><p>Choose a time that works best for you.</p></div><div id=\"dateSelectionView\"><div class=\"calendar-header\"><button class=\"nav-btn\" id=\"prevMonth\">‹</button><span class=\"current-month\" id=\"currentMonth\"></span><button class=\"nav-btn\" id=\"nextMonth\">›</button></div><div class=\"calendar-weekdays\"><div>S</div><div>M</div><div>T</div><div>W</div><div>T</div><div>F</div><div>S</div></div><div class=\"calendar-days\" id=\"calendarDays\"></div></div><div id=\"timeSelectionView\" style=\"display:none;\"><div class=\"time-selection-header\"><h4 id=\"selectedDateDisplay\">Available Times</h4><button class=\"btn-secondary btn-small\" id=\"backToCalendarBtn\">Change Date</button></div><div class=\"slots-container\" id=\"slotsContainer\"><div class=\"placeholder-msg\">Loading times...</div></div></div></div><div class=\"step-content\" id=\"step2\" data-step=\"2\" style=\"display:none;\"><div class=\"step-header\"><h3>Confirm Your Details</h3><p>Please provide your information to secure your spot.</p></div><div class=\"selected-slot-summary\" id=\"selectedSlotSummary\"></div><form id=\"bookingDetailsForm\"><input type=\"hidden\" id=\"leadId\" required><div class=\"form-group\"><label for=\"notes\">Session Goals (Optional)</label><textarea id=\"notes\" placeholder=\"What's the #1 thing you want to achieve?\" rows=\"4\"></textarea></div><div class=\"form-actions\"><button type=\"button\" class=\"btn-secondary\" id=\"backToStep1\">Back</button><button type=\"button\" class=\"btn-primary\" id=\"bookNowBtn\">Confirm & Continue</button></div></form></div><div class=\"step-content\" id=\"step3\" data-step=\"3\" style=\"display:none;\"><div class=\"step-header\"><h3>Pre-Session Assessment</h3><p>This helps us prepare for our call. It will only take a minute.</p></div><div class=\"questionnaire-progress\"><div class=\"progress-bar\"><div class=\"progress-bar-inner\" id=\"qProgress\"></div></div><span id=\"qProgressText\"></span></div><form id=\"coachQuestionnaireForm\"><div class=\"q-step active\" data-qstep=\"1\"><h5>Personal Information</h5><div class=\"form-group\"><label for=\"coachFullName\">Full Name *</label><input type=\"text\" id=\"coachFullName\" name=\"fullName\" required></div><div class=\"form-group\"><label for=\"coachEmail\">Email Address *</label><input type=\"email\" id=\"coachEmail\" name=\"email\" required></div><div class=\"form-group\"><label for=\"coachWhatsapp\">WhatsApp Number *</label><input type=\"tel\" id=\"coachWhatsapp\" name=\"whatsappNumber\" required></div><div class=\"form-group\"><label for=\"coachAge\">Age *</label><input type=\"number\" id=\"coachAge\" name=\"age\" min=\"18\" max=\"100\" required></div><div class=\"form-group\"><label for=\"coachCity\">City, Country *</label><input type=\"text\" id=\"coachCity\" name=\"cityCountry\" required></div></div><div class=\"q-step\" data-qstep=\"2\"><h5>Professional Background</h5><div class=\"form-group\"><label for=\"coachProfession\">Current Profession *</label><input type=\"text\" id=\"coachProfession\" name=\"profession\" required></div><div class=\"form-group\"><label for=\"coachDescription\">Employment Type *</label><select id=\"coachDescription\" name=\"description\" required><option value=\"\">Select...</option><option value=\"Full-time job\">Full-time job</option><option value=\"Part-time job\">Part-time job</option><option value=\"Freelancer\">Freelancer</option><option value=\"Business owner\">Business owner</option><option value=\"Student\">Student</option></select></div><div class=\"form-group\"><label for=\"coachInstagram\">Instagram Username</label><input type=\"text\" id=\"coachInstagram\" name=\"instagramUsername\" placeholder=\"@username\"></div><div class=\"form-group\"><label for=\"coachMlmExperience\">Any MLM experience? *</label><select id=\"coachMlmExperience\" name=\"mlmExperience\" required><option value=\"\">Select...</option><option value=\"None\">No</option><option value=\"Beginner\">0-1 years</option><option value=\"Intermediate\">1-3 years</option><option value=\"Advanced\">3+ years</option></select></div></div><div class=\"q-step\" data-qstep=\"3\"><h5>Your Motivation</h5><div class=\"form-group\"><label for=\"coachWatchedVideo\">Have you watched our opportunity video? *</label><select id=\"coachWatchedVideo\" name=\"watchedVideo\" required><option value=\"\">Select...</option><option value=\"Yes\">Yes</option><option value=\"Partially\">Partially</option><option value=\"No\">No</option></select></div><div class=\"form-group\"><label for=\"coachReasonForBooking\">What is your main reason for booking this call? *</label><textarea id=\"coachReasonForBooking\" name=\"reasonForBooking\" rows=\"3\" required></textarea></div><div class=\"form-group\"><label for=\"coachMotivation\">What motivates you to become a coach? *</label><textarea id=\"coachMotivation\" name=\"motivation\" rows=\"3\" required></textarea></div></div><div class=\"q-step\" data-qstep=\"4\"><h5>Your Commitment</h5><div class=\"form-group\"><label for=\"coachReadiness\">How ready are you to start? *</label><select id=\"coachReadiness\" name=\"readiness\" required><option value=\"\">Select Readiness</option><option value=\"Very ready\">Immediately</option><option value=\"Somewhat ready\">Within 1-2 months</option><option value=\"Exploring\">Just exploring</option></select></div><div class=\"form-group\"><label for=\"coachTimeCommitment\">How many hours per day can you commit? *</label><select id=\"coachTimeCommitment\" name=\"timeCommitment\" required><option value=\"\">Select Time</option><option value=\"8+ hours/day\">8+ hours</option><option value=\"4-8 hours/day\">4-8 hours</option><option value=\"2-4 hours/day\">2-4 hours</option><option value=\"1-2 hours/day\">1-2 hours</option></select></div><div class=\"form-group\"><label for=\"coachSeriousnessScale\">On a scale of 1-10, how serious are you? *</label><input type=\"range\" id=\"coachSeriousnessScale\" name=\"seriousnessScale\" min=\"1\" max=\"10\" value=\"5\" required><span class=\"range-value\" id=\"coachSeriousnessValue\">5</span></div></div><div class=\"form-actions\"><button type=\"button\" class=\"btn-secondary q-back\" style=\"display:none;\">Back</button><button type=\"button\" class=\"btn-primary q-next\">Next</button><button type=\"submit\" class=\"btn-primary q-submit\" style=\"display:none;\">Submit Assessment</button></div></form></div><div class=\"step-content\" id=\"step4\" data-step=\"4\" style=\"display:none;\"><div class=\"success-container\"><div class=\"success-icon\"><svg viewBox=\"0 0 24 24\"><path d=\"M22 11.08V12a10 10 0 1 1-5.93-9.14\"/><polyline points=\"22 4 12 14.01 9 11.01\"/></svg></div><h3>All Set! Your Session is Booked.</h3><p>Thank you for completing the assessment. We've sent a confirmation and a calendar invite to your email.</p><div class=\"success-details\" id=\"successDetails\"></div><div class=\"form-actions\"><button type=\"button\" class=\"btn-primary\" id=\"bookAnotherBtn\">Schedule Another Session</button></div></div></div></div></div></div>",
    "css": ":root { --primary-color: #3B82F6; --primary-hover: #2563EB; --dark-bg: #111827; --light-bg: #F7F8FA; --text-dark: #1F2937; --text-light: #6B7280; --border-color: #E5E7EB; --white: #FFFFFF; --success: #10B981; --danger-bg: #FEE2E2; --danger-text: #EF4444; --font-family: 'Inter', sans-serif; } * { margin: 0; padding: 0; box-sizing: border-box; } .pro-booking-page { font-family: var(--font-family); background-color: var(--light-bg); min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 1.5rem; } .pro-booking-container { display: flex; width: 100%; max-width: 1100px; height: 90vh; max-height: 750px; background-color: var(--white); border-radius: 24px; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.25); overflow: hidden; } .info-panel { width: 40%; background-color: var(--dark-bg); background-image: radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0); background-size: 20px 20px; color: var(--white); padding: 2.5rem; display: flex; flex-direction: column; } .info-content h2 { font-size: 2rem; font-weight: 700; margin-bottom: 1rem; line-height: 1.2; } .info-content > p { color: #9CA3AF; line-height: 1.6; margin-bottom: 2.5rem; } .info-features { display: flex; flex-direction: column; gap: 1.5rem; } .feature-item { display: flex; align-items: center; gap: 1rem; } .feature-icon { width: 40px; height: 40px; background-color: rgba(59, 130, 246, 0.1); border-radius: 8px; display: flex; align-items: center; justify-content: center; color: var(--primary-color); flex-shrink: 0; } .feature-icon svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; } .feature-item span { color: #D1D5DB; font-weight: 500; } .feature-item strong { color: var(--white); font-weight: 600; } .info-divider { border: none; border-top: 1px solid #374151; margin: 2rem 0; } .info-subtitle { color: #9CA3AF; font-size: 0.9rem; font-weight: 500; margin-bottom: 1.5rem; text-transform: uppercase; letter-spacing: 0.05em; } .info-footer { margin-top: auto; font-size: 0.8rem; color: #4B5563; } .booking-panel { width: 60%; padding: 2.5rem; overflow-y: auto; position: relative; } .api-status { padding: 0.75rem 1rem; border-radius: 8px; margin-bottom: 1rem; font-weight: 500; display: none; } .api-status.loading { display: block; background-color: #EFF6FF; color: #3B82F6; } .api-status.error { display: block; background-color: var(--danger-bg); color: var(--danger-text); } .step-indicator { display: flex; align-items: center; margin-bottom: 2rem; position: relative; } .indicator-line { position: absolute; height: 2px; background-color: var(--border-color); top: 16px; left: 16px; right: 16px; z-index: 0; } .indicator-item { display: flex; flex-direction: column; align-items: center; gap: 0.5rem; flex: 1; position: relative; z-index: 1; } .indicator-item span { width: 32px; height: 32px; border-radius: 50%; background-color: var(--white); border: 2px solid var(--border-color); display: flex; align-items: center; justify-content: center; font-weight: 600; color: var(--text-light); transition: all 0.3s ease; } .indicator-item span svg { width: 18px; height: 18px; stroke: var(--white); } .indicator-item p { font-size: 0.8rem; font-weight: 500; color: var(--text-light); } .indicator-item.active span { background-color: var(--primary-color); border-color: var(--primary-color); color: var(--white); } .indicator-item.active p { color: var(--text-dark); } .indicator-item.completed span { background-color: var(--success); border-color: var(--success); } .step-content { animation: fadeIn 0.5s ease; } @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } } .step-header { text-align: center; margin-bottom: 2rem; } .step-header h3 { font-size: 1.5rem; color: var(--text-dark); margin-bottom: 0.25rem; } .step-header p { color: var(--text-light); } .calendar-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; padding: 0 1rem; } .nav-btn { background: transparent; border: 1px solid var(--border-color); color: var(--text-light); border-radius: 8px; width: 36px; height: 36px; cursor: pointer; transition: all 0.2s; } .nav-btn:hover { background-color: var(--light-bg); border-color: var(--primary-color); color: var(--primary-color); } .current-month { font-weight: 600; } .calendar-weekdays, .calendar-days { display: grid; grid-template-columns: repeat(7, 1fr); gap: 0.25rem; padding: 0 1rem; } .calendar-weekdays div { text-align: center; font-size: 0.8rem; color: var(--text-light); } .calendar-days { margin-top: 0.5rem; } .calendar-day { aspect-ratio: 1; display: flex; align-items: center; justify-content: center; border-radius: 50%; cursor: pointer; border: 2px solid transparent; transition: all 0.2s; font-weight: 500; } .calendar-day.available:hover { background-color: #EFF6FF; } .calendar-day.selected { background-color: var(--primary-color); color: var(--white); } .calendar-day.unavailable { color: #D1D5DB; cursor: not-allowed; text-decoration: line-through; } .calendar-day.blocked { background-color: var(--danger-bg); color: var(--danger-text); cursor: not-allowed; text-decoration: line-through; font-weight: 400; } .calendar-day.blocked:hover { background-color: var(--danger-bg); } .time-selection-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; } .time-selection-header h4 { font-size: 1rem; font-weight: 600; color: var(--text-dark); } .slots-container { display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; max-height: 280px; overflow-y: auto; padding: 0 0.5rem 0.5rem 0; } .slot-btn { width: 100%; padding: 0.75rem; background-color: var(--white); border: 1px solid var(--border-color); border-radius: 8px; font-size: 0.9rem; font-weight: 500; cursor: pointer; transition: all 0.2s ease; } .slot-btn:hover { background-color: var(--primary-color); color: var(--white); border-color: var(--primary-color); } .placeholder-msg { grid-column: 1/-1; text-align: center; padding: 2rem; background-color: var(--light-bg); border-radius: 8px; color: var(--text-light); } .selected-slot-summary { background-color: var(--light-bg); padding: 1rem; border-radius: 8px; margin-bottom: 1.5rem; text-align: center; font-weight: 500; border: 1px solid var(--border-color); } .form-group { margin-bottom: 1rem; } .form-group label { display: block; font-size: 0.875rem; font-weight: 500; color: var(--text-dark); margin-bottom: 0.5rem; } .form-group input, .form-group textarea, .form-group select { width: 100%; padding: 0.75rem; border: 1px solid var(--border-color); border-radius: 8px; font-size: 1rem; transition: border-color 0.2s, box-shadow 0.2s; } .form-group input:focus, .form-group textarea:focus, .form-group select:focus { outline: none; border-color: var(--primary-color); box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2); } .form-actions { display: flex; gap: 1rem; margin-top: 1.5rem; justify-content: center; } .btn-primary, .btn-secondary { width: 100%; border: none; padding: 0.875rem 1.5rem; border-radius: 8px; font-size: 1rem; font-weight: 500; cursor: pointer; transition: all 0.2s; } .btn-primary { background-color: var(--primary-color); color: var(--white); } .btn-primary:hover { background-color: var(--primary-hover); } .btn-secondary { background-color: var(--white); color: var(--text-dark); border: 1px solid var(--border-color); } .btn-secondary.btn-small { width: auto; padding: 0.5rem 1rem; font-size: 0.875rem; } .btn-secondary:hover { background-color: var(--light-bg); } #coachQuestionnaireForm .q-step { display: none; } #coachQuestionnaireForm .q-step.active { display: block; animation: fadeIn 0.5s; } #coachQuestionnaireForm .q-step h5 { font-size: 1.1rem; font-weight: 600; margin-bottom: 1.5rem; padding-bottom: 0.5rem; border-bottom: 1px solid var(--border-color); } .questionnaire-progress { margin-bottom: 2rem; } .progress-bar { width: 100%; height: 8px; background-color: var(--border-color); border-radius: 4px; overflow: hidden; } .progress-bar-inner { height: 100%; width: 0; background-color: var(--primary-color); transition: width 0.3s ease; } #qProgressText { text-align: right; display: block; font-size: 0.8rem; color: var(--text-light); margin-top: 0.5rem; } .range-value { display: block; text-align: center; font-weight: 600; color: var(--primary-color); margin-top: 0.5rem; } .success-container { text-align: center; padding-top: 2rem; } .success-icon { width: 64px; height: 64px; background-color: #D1FAE5; color: var(--success); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem; } .success-icon svg { width: 32px; height: 32px; } .success-details { background-color: var(--light-bg); padding: 1.5rem; border-radius: 12px; margin: 1.5rem 0; text-align: left; } @media (max-width: 900px) { .pro-booking-container { flex-direction: column; height: auto; max-height: none; } .info-panel, .booking-panel { width: 100%; } .booking-panel { padding: 1.5rem; } }",
    "js": "(function() { 'use strict'; var qStep = 1; window.appointmentState = { currentStep: 1, currentDate: new Date(), selectedDate: null, selectedSlot: null, coachAvailability: null, appointmentDetails: null, coachId: null, blockedDates: new Set() }; var BASE_URL = 'https://api.funnelseye.com'; var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']; function safeGetElementById(id) { return document.getElementById(id); } function init() { window.appointmentState.coachId = localStorage.getItem('coachId') || '68862a5cb68c7496ffbf7d7c'; var leadIdInput = safeGetElementById('leadId'); if (leadIdInput) { leadIdInput.value = localStorage.getItem('leadId') || ''; } setupEventListeners(); fetchCoachAvailability(); renderCalendar(); updateStepUI(); showDateView(); } function setupEventListeners() { safeGetElementById('prevMonth').addEventListener('click', function() { changeMonth(-1); }); safeGetElementById('nextMonth').addEventListener('click', function() { changeMonth(1); }); safeGetElementById('backToStep1').addEventListener('click', function() { navigateToStep(1); }); safeGetElementById('backToCalendarBtn').addEventListener('click', showDateView); safeGetElementById('bookNowBtn').addEventListener('click', bookAppointment); safeGetElementById('bookAnotherBtn').addEventListener('click', resetForm); var qForm = safeGetElementById('coachQuestionnaireForm'); if (qForm) { qForm.querySelector('.q-next').addEventListener('click', function() { navigateQuestionnaire(1); }); qForm.querySelector('.q-back').addEventListener('click', function() { navigateQuestionnaire(-1); }); qForm.addEventListener('submit', submitQuestionnaire); } safeGetElementById('coachSeriousnessScale').addEventListener('input', function(e) { var valueDisplay = safeGetElementById('coachSeriousnessValue'); if (valueDisplay) valueDisplay.textContent = e.target.value; }); } function showDateView() { safeGetElementById('dateSelectionView').style.display = 'block'; safeGetElementById('timeSelectionView').style.display = 'none'; } function showTimeView() { safeGetElementById('dateSelectionView').style.display = 'none'; safeGetElementById('timeSelectionView').style.display = 'block'; } function navigateToStep(step) { document.querySelectorAll('.step-content').forEach(function(el) { el.style.display = 'none'; }); safeGetElementById('step' + step).style.display = 'block'; window.appointmentState.currentStep = step; updateStepUI(); } function updateStepUI() { var indicators = document.querySelectorAll('.indicator-item'); indicators.forEach(function(item) { var step = parseInt(item.getAttribute('data-step')); if (step < window.appointmentState.currentStep) { item.classList.add('completed'); item.classList.remove('active'); } else if (step === window.appointmentState.currentStep) { item.classList.add('active'); item.classList.remove('completed'); } else { item.classList.remove('active', 'completed'); } }); } function changeMonth(direction) { window.appointmentState.currentDate.setMonth(window.appointmentState.currentDate.getMonth() + direction); renderCalendar(); } function renderCalendar() { var state = window.appointmentState; var year = state.currentDate.getFullYear(); var month = state.currentDate.getMonth(); safeGetElementById('currentMonth').textContent = MONTHS[month] + ' ' + year; var calendarDays = safeGetElementById('calendarDays'); calendarDays.innerHTML = ''; var firstDay = new Date(year, month, 1).getDay(); var daysInMonth = new Date(year, month + 1, 0).getDate(); for (var i = 0; i < firstDay; i++) { calendarDays.insertAdjacentHTML('beforeend', '<div></div>'); } var today = new Date(); today.setHours(0, 0, 0, 0); for (var day = 1; day <= daysInMonth; day++) { (function(day) { var date = new Date(year, month, day); var dateKey = date.getFullYear() + '-' + date.getMonth() + '-' + date.getDate(); var dayEl = document.createElement('div'); dayEl.className = 'calendar-day'; dayEl.textContent = day; if (state.blockedDates.has(dateKey)) { dayEl.classList.add('blocked'); } else if (date < today) { dayEl.classList.add('unavailable'); } else { dayEl.classList.add('available'); dayEl.onclick = function() { selectDate(date); }; } if (state.selectedDate && date.toDateString() === state.selectedDate.toDateString()) { dayEl.classList.add('selected'); } calendarDays.appendChild(dayEl); })(day); } } function selectDate(date) { window.appointmentState.selectedDate = date; safeGetElementById('selectedDateDisplay').textContent = 'Available times for ' + date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }); renderCalendar(); fetchAvailableSlots(date); } function updateInfoPanel(data) { safeGetElementById('infoDuration').textContent = data.defaultAppointmentDuration || '--'; safeGetElementById('infoBuffer').textContent = data.bufferTime || '--'; safeGetElementById('infoTimezone').textContent = data.timeZone || 'Not Set'; } function fetchCoachAvailability() { showApiStatus('loading', 'Fetching coach availability...'); fetch(BASE_URL + '/api/coach/' + window.appointmentState.coachId + '/availability').then(handleResponse).then(function(result) { if (result.success && result.data) { window.appointmentState.coachAvailability = result.data; updateInfoPanel(result.data); window.appointmentState.blockedDates.clear(); if (result.data.unavailableSlots && Array.isArray(result.data.unavailableSlots)) { result.data.unavailableSlots.forEach(function(slot) { var current = new Date(slot.start); var end = new Date(slot.end); while (current <= end) { var key = current.getFullYear() + '-' + current.getMonth() + '-' + current.getDate(); window.appointmentState.blockedDates.add(key); current.setDate(current.getDate() + 1); } }); } renderCalendar(); hideApiStatus(); } else { throw new Error('Invalid availability data'); } }).catch(handleApiError); } function fetchAvailableSlots(date) { showApiStatus('loading', 'Fetching slots...'); showTimeView(); var timezone = (window.appointmentState.coachAvailability && window.appointmentState.coachAvailability.timeZone) || 'Asia/Kolkata'; var year = date.getFullYear(); var month = String(date.getMonth() + 1).padStart(2, '0'); var day = String(date.getDate()).padStart(2, '0'); var dateStringForAPI = year + '-' + month + '-' + day; var dateISO = dateStringForAPI + 'T00:00:00.000Z'; fetch(BASE_URL + '/api/coach/' + window.appointmentState.coachId + '/available-slots?date=' + dateISO + '&timeZone=' + encodeURIComponent(timezone)).then(handleResponse).then(function(result) { var slots = result.success ? result.slots : []; displayAvailableSlots(slots, timezone); hideApiStatus(); }).catch(function(err) { handleApiError(err); displayAvailableSlots([], timezone); }); } function displayAvailableSlots(slots, timezone) { var container = safeGetElementById('slotsContainer'); if (slots.length === 0) { container.innerHTML = '<div class=\"placeholder-msg\">No slots available for this day.</div>'; return; } var slotsHtml = ''; for (var i = 0; i < slots.length; i++) { var slot = slots[i]; var timeString = new Date(slot.startTime).toLocaleTimeString('en-US', { timeZone: timezone, hour: '2-digit', minute: '2-digit', hour12: true }); slotsHtml += '<button class=\"slot-btn\" data-starttime=\"' + slot.startTime + '\">' + timeString + '</button>'; } container.innerHTML = slotsHtml; container.querySelectorAll('.slot-btn').forEach(function(btn) { btn.addEventListener('click', selectSlot); }); } function selectSlot(e) { window.appointmentState.selectedSlot = { startTime: e.target.getAttribute('data-starttime'), duration: window.appointmentState.coachAvailability.defaultAppointmentDuration || 30 }; var timezone = (window.appointmentState.coachAvailability && window.appointmentState.coachAvailability.timeZone) || 'Asia/Kolkata'; var summary = safeGetElementById('selectedSlotSummary'); if (summary) { var dateString = new Date(window.appointmentState.selectedSlot.startTime).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }); var timeString = new Date(window.appointmentState.selectedSlot.startTime).toLocaleTimeString('en-US', { timeZone: timezone, hour: '2-digit', minute: '2-digit', hour12: true }); summary.innerHTML = 'You\\'ve selected: <strong>' + dateString + '</strong> at <strong>' + timeString + '</strong>'; } navigateToStep(2); } function bookAppointment() { var leadIdInput = safeGetElementById('leadId'); if (!leadIdInput || !leadIdInput.value.trim()) { showApiStatus('error', 'Lead ID is missing. Please contact support or try again.'); return; } showApiStatus('loading', 'Confirming your booking...'); var payload = { leadId: leadIdInput.value.trim(), startTime: window.appointmentState.selectedSlot.startTime, duration: window.appointmentState.selectedSlot.duration, notes: safeGetElementById('notes').value.trim(), timeZone: (window.appointmentState.coachAvailability && window.appointmentState.coachAvailability.timeZone) || 'Asia/Kolkata' }; fetch(BASE_URL + '/api/coach/' + window.appointmentState.coachId + '/book', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }).then(handleResponse).then(function(result) { if (result.success) { window.appointmentState.appointmentDetails = result.appointmentDetails || result.data; localStorage.setItem('leadId', leadIdInput.value.trim()); hideApiStatus(); navigateToStep(3); } else { throw new Error(result.message || 'Booking failed.'); } }).catch(handleApiError); } function navigateQuestionnaire(direction) { var steps = document.querySelectorAll('.q-step'); var newStep = qStep + direction; if (newStep > 0 && newStep <= steps.length) { qStep = newStep; steps.forEach(function(s) { s.classList.remove('active'); }); document.querySelector('.q-step[data-qstep=\"' + qStep + '\"]').classList.add('active'); updateQuestionnaireUI(steps.length); } } function updateQuestionnaireUI(totalSteps) { var qForm = safeGetElementById('coachQuestionnaireForm'); qForm.querySelector('.q-back').style.display = qStep > 1 ? 'block' : 'none'; qForm.querySelector('.q-next').style.display = qStep < totalSteps ? 'block' : 'none'; qForm.querySelector('.q-submit').style.display = qStep === totalSteps ? 'block' : 'none'; var progress = (qStep / totalSteps) * 100; safeGetElementById('qProgress').style.width = progress + '%'; safeGetElementById('qProgressText').textContent = 'Part ' + qStep + ' of ' + totalSteps; } function submitQuestionnaire(e) { e.preventDefault(); showApiStatus('loading', 'Submitting assessment...'); var leadId = localStorage.getItem('leadId'); var formData = new FormData(e.target); var formObject = {}; formData.forEach(function(value, key){ formObject[key] = value; }); var questionnaireData = { coachQuestions: formObject }; fetch(BASE_URL + '/api/leads/' + leadId, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(questionnaireData) }).then(handleResponse).then(function(result) { if (result.success || result.message === 'Lead updated successfully') { hideApiStatus(); displaySuccess(); navigateToStep(4); } else { throw new Error(result.message || 'Submission failed.'); } }).catch(handleApiError); } function displaySuccess() { var detailsEl = safeGetElementById('successDetails'); var state = window.appointmentState; var timezone = (state.coachAvailability && state.coachAvailability.timeZone) || 'Asia/Kolkata'; var dateString = new Date(state.appointmentDetails.startTime).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', timeZone: timezone }); var timeString = new Date(state.appointmentDetails.startTime).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true, timeZone: timezone }); detailsEl.innerHTML = '<p><strong>Date:</strong> ' + dateString + '</p><p><strong>Time:</strong> ' + timeString + '</p>'; } function resetForm() { window.appointmentState.currentStep = 1; window.appointmentState.selectedDate = null; window.appointmentState.selectedSlot = null; window.appointmentState.appointmentDetails = null; qStep = 1; safeGetElementById('bookingDetailsForm').reset(); safeGetElementById('coachQuestionnaireForm').reset(); document.querySelectorAll('.q-step').forEach(function(s, i) { s.classList.toggle('active', i === 0); }); updateQuestionnaireUI(document.querySelectorAll('.q-step').length); renderCalendar(); showDateView(); navigateToStep(1); } function showApiStatus(type, message) { var el = safeGetElementById('apiStatus'); el.className = 'api-status ' + type; el.textContent = message; el.style.display = 'block'; } function hideApiStatus() { var el = safeGetElementById('apiStatus'); if (el) el.style.display = 'none'; } function handleResponse(response) { if (!response.ok) { return response.text().then(function(text) { throw new Error(text || 'Network response was not ok'); }); } return response.json(); } function handleApiError(error) { console.error('API Error:', error); showApiStatus('error', error.message || 'An unexpected error occurred.'); } if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', init); } else { init(); } })();"
  },

'client_appointment_booking': {
  name: 'Client Appointment Booking',
  description: 'Professional appointment booking with post-booking client questionnaire',
  thumbnail: 'https://placehold.co/400x300/10b981/ffffff?text=Client+Booking',
  html: `
    <div class="appointment-booking">
      <div class="booking-container">
        <div class="booking-header">
          <h1>Schedule Your Fitness Consultation</h1>
          <p>Book your personalized fitness session and complete the health assessment</p>
        </div>
        
        <div class="booking-grid">
          <div class="calendar-section">
            <div class="calendar-header">
              <h3>Select Date & Time</h3>
              <div class="month-navigation">
                <button class="nav-btn prev" id="prevMonth">‹</button>
                <span class="current-month" id="currentMonth">Loading...</span>
                <button class="nav-btn next" id="nextMonth">›</button>
              </div>
            </div>
            
            <div class="calendar-container">
              <div class="calendar-weekdays">
                <div class="weekday">Sun</div>
                <div class="weekday">Mon</div>
                <div class="weekday">Tue</div>
                <div class="weekday">Wed</div>
                <div class="weekday">Thu</div>
                <div class="weekday">Fri</div>
                <div class="weekday">Sat</div>
              </div>
              <div class="calendar-days" id="calendarDays">
                <!-- Days will be populated by JavaScript -->
              </div>
            </div>

            <div class="coach-info" id="coachInfo" style="display: none;">
              <h4>🏃‍♂️ Coach Information</h4>
              <p><strong>Coach ID:</strong> <span id="displayCoachId">Loading...</span></p>
              <p><strong>Timezone:</strong> <span id="coachTimezone">Asia/Kolkata</span></p>
              <p><strong>Session Duration:</strong> <span id="sessionDuration">30</span> minutes</p>
              <div class="working-hours" id="workingHours"></div>
            </div>
          </div>
          
          <div class="details-section">
            <div class="api-status" id="apiStatus" style="display: none;">
              <div class="status-message" id="statusMessage"></div>
            </div>

            <div class="time-slots-section">
              <h4>Available Slots - <span id="selectedDateDisplay">Select a date</span></h4>
              <div class="day-info" id="dayInfo" style="display: none;">
                <p id="daySchedule"></p>
              </div>
              <div class="slots-container" id="slotsContainer">
                <p class="no-slots-msg">📅 Please select a date to view available slots</p>
              </div>
            </div>

            <div class="booking-form-section" id="bookingForm" style="display: none;">
              <h4>📋 Booking Details</h4>
              
              <div class="selected-slot-info" id="selectedSlotInfo">
                <h5>📋 Selected Appointment</h5>
                <div id="slotDetails"></div>
              </div>
              
              <div class="form-group">
                <label for="leadId">👤 Lead ID *</label>
                <input type="text" id="leadId" placeholder="Enter your Lead ID" required>
              </div>
              
              <div class="form-group">
                <label for="notes">📝 Session Notes</label>
                <textarea id="notes" placeholder="Initial consultation to discuss fitness goals and create a custom workout plan." rows="3"></textarea>
              </div>
              
              <button class="book-now-btn" id="bookNowBtn">
                <span>✅ Confirm Booking</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Client Questionnaire Screen -->
        <div class="questionnaire-screen" id="questionnaireScreen" style="display: none;">
          <div class="questionnaire-header">
            <div class="progress-indicator">
              <div class="step completed">
                <span class="step-number">1</span>
                <span class="step-label">Appointment Booked</span>
              </div>
              <div class="progress-line"></div>
              <div class="step active">
                <span class="step-number">2</span>
                <span class="step-label">Health Assessment</span>
              </div>
            </div>
            <h2>🏋️‍♂️ Fitness & Health Assessment</h2>
            <p>Please complete this health assessment to help us create your personalized fitness plan.</p>
          </div>

          <form class="client-questionnaire-form" id="clientQuestionnaireForm">
            <div class="form-sections">
              
              <!-- Personal Information Section -->
              <div class="form-section">
                <h3>👤 Personal Information</h3>
                <div class="form-grid">
                  <div class="form-group">
                    <label for="clientFullName">Full Name *</label>
                    <input type="text" id="clientFullName" name="fullName" required>
                  </div>
                  <div class="form-group">
                    <label for="clientEmail">Email Address *</label>
                    <input type="email" id="clientEmail" name="email" required>
                  </div>
                  <div class="form-group">
                    <label for="clientWhatsapp">WhatsApp Number *</label>
                    <input type="tel" id="clientWhatsapp" name="whatsappNumber" required>
                  </div>
                  <div class="form-group">
                    <label for="clientCity">City, Country *</label>
                    <input type="text" id="clientCity" name="cityCountry" required>
                  </div>
                  <div class="form-group">
                    <label for="clientInstagram">Instagram Username</label>
                    <input type="text" id="clientInstagram" name="instagramUsername" placeholder="@username">
                  </div>
                  <div class="form-group">
                    <label for="clientAge">Age *</label>
                    <input type="number" id="clientAge" name="age" min="16" max="100" required>
                  </div>
                </div>
              </div>

              <!-- Professional & Lifestyle Section -->
              <div class="form-section">
                <h3>💼 Professional & Lifestyle</h3>
                <div class="form-grid">
                  <div class="form-group">
                    <label for="clientProfession">Current Profession *</label>
                    <input type="text" id="clientProfession" name="profession" required>
                  </div>
                  <div class="form-group">
                    <label for="clientWatchedVideo">Have you watched our fitness program video? *</label>
                    <select id="clientWatchedVideo" name="watchedVideo" required>
                      <option value="">Select Option</option>
                      <option value="Yes">Yes, completely</option>
                      <option value="Partially">Partially</option>
                      <option value="No">No</option>
                    </select>
                  </div>
                </div>
              </div>

              <!-- Health & Fitness Goals Section -->
              <div class="form-section">
                <h3>🎯 Health & Fitness Goals</h3>
                <div class="form-grid">
                  <div class="form-group">
                    <label for="clientHealthGoal">Primary Health/Fitness Goal *</label>
                    <select id="clientHealthGoal" name="healthGoal" required>
                      <option value="">Select Your Primary Goal</option>
                      <option value="Weight Loss">Weight Loss</option>
                      <option value="Muscle Gain">Muscle Gain/Strength Building</option>
                      <option value="General Fitness">General Fitness & Health</option>
                      <option value="Athletic Performance">Athletic Performance</option>
                      <option value="Rehabilitation">Post-injury Rehabilitation</option>
                      <option value="Endurance">Improve Endurance</option>
                      <option value="Flexibility">Improve Flexibility</option>
                      <option value="Lifestyle Change">Overall Lifestyle Change</option>
                    </select>
                  </div>
                  <div class="form-group">
                    <label for="clientActivityLevel">Current Activity Level *</label>
                    <select id="clientActivityLevel" name="activityLevel" required>
                      <option value="">Select Activity Level</option>
                      <option value="Sedentary">Sedentary (little to no exercise)</option>
                      <option value="Lightly active">Lightly Active (light exercise 1-3 days/week)</option>
                      <option value="Moderately active">Moderately Active (moderate exercise 3-5 days/week)</option>
                      <option value="Very active">Very Active (hard exercise 6-7 days/week)</option>
                      <option value="Extremely active">Extremely Active (very hard exercise, physical job)</option>
                    </select>
                  </div>
                </div>
              </div>

              <!-- Medical & Supplements Section -->
              <div class="form-section">
                <h3>🏥 Medical Information</h3>
                <div class="form-grid">
                  <div class="form-group">
                    <label for="clientMedicalConditions">Do you have any medical conditions or injuries? *</label>
                    <select id="clientMedicalConditions" name="medicalConditions" required>
                      <option value="">Select Option</option>
                      <option value="None">No medical conditions</option>
                      <option value="Diabetes">Diabetes</option>
                      <option value="Hypertension">High Blood Pressure</option>
                      <option value="Heart condition">Heart Condition</option>
                      <option value="Joint issues">Joint Problems/Arthritis</option>
                      <option value="Back problems">Back Problems</option>
                      <option value="Other">Other (please specify in motivation)</option>
                    </select>
                  </div>
                  <div class="form-group">
                    <label for="clientSupplements">Current Supplements/Nutrition Program *</label>
                    <select id="clientSupplements" name="supplements" required>
                      <option value="">Select Current Status</option>
                      <option value="None">No supplements currently</option>
                      <option value="Protein powder">Protein powder only</option>
                      <option value="Protein powder, multivitamins">Basic supplements (protein + vitamins)</option>
                      <option value="Comprehensive program">Comprehensive supplement program</option>
                      <option value="Professional guidance">Following professional guidance</option>
                    </select>
                  </div>
                </div>
              </div>

              <!-- Commitment & Investment Section -->
              <div class="form-section">
                <h3>💪 Commitment & Investment</h3>
                <div class="form-grid">
                  <div class="form-group">
                    <label for="clientWillingToInvest">Are you willing to invest in your health and fitness? *</label>
                    <select id="clientWillingToInvest" name="willingToInvest" required>
                      <option value="">Select Investment Readiness</option>
                      <option value="Yes">Yes, I'm ready to invest in my health</option>
                      <option value="Maybe, depends on the plan">Maybe, depends on the program</option>
                      <option value="Budget conscious">I'm budget conscious but interested</option>
                      <option value="Looking for free options">Looking for free/low-cost options</option>
                    </select>
                  </div>
                  <div class="form-group">
                    <label for="clientBiggestObstacle">What's your biggest obstacle to achieving fitness goals? *</label>
                    <select id="clientBiggestObstacle" name="biggestObstacle" required>
                      <option value="">Select Main Obstacle</option>
                      <option value="Lack of time due to work">Lack of time due to work</option>
                      <option value="Lack of motivation">Lack of motivation</option>
                      <option value="Don't know where to start">Don't know where to start</option>
                      <option value="Previous injuries">Previous injuries/health issues</option>
                      <option value="Financial constraints">Financial constraints</option>
                      <option value="Lack of support">Lack of family/social support</option>
                      <option value="Inconsistency">Inconsistency with routines</option>
                      <option value="Lack of knowledge">Lack of proper guidance/knowledge</option>
                    </select>
                  </div>
                  <div class="form-group">
                    <label for="clientSeriousnessScale">Rate your commitment to fitness goals (1-10) *</label>
                    <input type="range" id="clientSeriousnessScale" name="seriousnessScale" min="1" max="10" value="5" required>
                    <div class="range-labels">
                      <span>1 - Just Curious</span>
                      <span id="clientSeriousnessValue">5</span>
                      <span>10 - Extremely Committed</span>
                    </div>
                  </div>
                  <div class="form-group full-width">
                    <label for="clientMotivation">What motivates you to start this fitness journey? *</label>
                    <textarea id="clientMotivation" name="motivation" rows="3" required placeholder="Share what drives you to improve your health and fitness..."></textarea>
                  </div>
                </div>
              </div>

            </div>

            <div class="form-actions">
              <button type="submit" class="submit-questionnaire-btn">
                <span>🏁 Complete Health Assessment</span>
              </button>
            </div>
          </form>
        </div>

        <!-- Success Screen -->
        <div class="success-screen" id="successScreen" style="display: none;">
          <div class="success-icon">✅</div>
          <h2>🎉 Assessment Completed Successfully!</h2>
          <div class="success-details" id="successDetails"></div>
          <div class="next-steps">
            <h3>📋 Next Steps</h3>
            <p>Your fitness coach will review your health assessment and prepare a personalized fitness plan for your consultation session.</p>
          </div>
          <button class="book-another-btn" id="bookAnotherBtn">📅 Book Another Appointment</button>
        </div>
      </div>
    </div>
  `,
  css: `
    * { margin: 0; padding: 0; box-sizing: border-box; }
    .appointment-booking { min-height: 100vh; background: linear-gradient(135deg, #10b981 0%, #059669 100%); font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 1rem; }
    .booking-container { max-width: 1200px; margin: 0 auto; background: white; border-radius: 20px; padding: 50px; box-shadow: 0 25px 50px rgba(0,0,0,0.25); }
    .booking-header { text-align: center; margin-bottom: 50px; }
    .booking-header h1 { font-size: 2.5rem; font-weight: 800; color: #1a202c; margin-bottom: 15px; }
    .booking-header p { font-size: 1.2rem; color: #64748b; }
    .booking-grid { display: grid; grid-template-columns: 40% 60%; gap: 50px; }
    .calendar-section { background: #f8fafc; border-radius: 16px; padding: 30px; border: 1px solid #e2e8f0; }
    .calendar-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; }
    .calendar-header h3 { color: #1e293b; font-size: 1.3rem; }
    .month-navigation { display: flex; align-items: center; gap: 20px; }
    .nav-btn { background: #f7fafc; border: 1px solid #e2e8f0; cursor: pointer; padding: 0.5rem; border-radius: 6px; display: flex; align-items: center; justify-content: center; transition: all 0.2s ease; font-size: 1.2rem; width: 40px; height: 40px; }
    .nav-btn:hover:not(:disabled) { background: #edf2f7; border-color: #cbd5e0; }
    .nav-btn:disabled { opacity: 0.5; cursor: not-allowed; }
    .current-month { font-weight: 600; color: #1e293b; min-width: 120px; text-align: center; }
    .calendar-container { margin-bottom: 20px; }
    .calendar-weekdays { display: grid; grid-template-columns: repeat(7, 1fr); gap: 8px; margin-bottom: 10px; }
    .weekday { text-align: center; padding: 10px 5px; font-weight: 600; color: #64748b; font-size: 0.9rem; }
    .calendar-days { display: grid; grid-template-columns: repeat(7, 1fr); gap: 8px; }
    .calendar-day { aspect-ratio: 1; display: flex; align-items: center; justify-content: center; border-radius: 8px; cursor: pointer; transition: all 0.3s ease; font-weight: 500; border: 1px solid transparent; background: white; color: #1e293b; }
    .calendar-day.available { border-color: #e2e8f0; }
    .calendar-day.available:hover { background: #d1fae5; border-color: #10b981; }
    .calendar-day.selected { background: #10b981; color: white; border-color: #10b981; }
    .calendar-day.unavailable { color: #a0aec0; text-decoration: line-through; cursor: not-allowed; background: #f1f5f9; }
    .calendar-day.other-month { opacity: 0.3; cursor: not-allowed; }
    .coach-info { background: linear-gradient(135deg, #d1fae5 0%, #ecfdf5 100%); border: 2px solid #6ee7b7; border-radius: 12px; padding: 1.5rem; margin-top: 1.5rem; font-size: 0.875rem; }
    .coach-info h4 { margin: 0 0 1rem 0; color: #047857; font-size: 1rem; font-weight: 600; }
    .coach-info p { margin: 0.5rem 0; color: #047857; font-weight: 500; }
    .working-hours { margin-top: 1rem; }
    .working-hours p { margin: 0.5rem 0 0 0; font-weight: 600; }
    .working-hours ul { margin: 0.5rem 0 0 1rem; color: #047857; }
    .working-hours li { margin: 0.25rem 0; font-size: 0.8rem; padding: 0.25rem; border-radius: 4px; }
    .working-hours li.today-schedule { background: #a7f3d0; font-weight: 600; }
    .details-section { display: flex; flex-direction: column; gap: 30px; }
    .api-status { padding: 0.75rem 1rem; border-radius: 8px; margin-bottom: 1.5rem; display: none; align-items: center; gap: 0.5rem; font-weight: 500; font-size: 0.875rem; }
    .api-status.loading { background-color: #ecfdf5; color: #047857; border: 1px solid #a7f3d0; display: flex; }
    .api-status.error { background-color: #fff5f5; color: #e53e3e; border: 1px solid #feb2b2; display: flex; }
    .api-status.success { background-color: #f0fff4; color: #38a169; border: 1px solid #c6f6d5; display: flex; }
    .time-slots-section h4 { color: #2d3748; font-size: 1.1rem; font-weight: 600; margin-bottom: 1rem; }
    .day-info { background: #ecfdf5; border: 1px solid #a7f3d0; border-radius: 8px; padding: 0.75rem; margin-bottom: 1rem; display: none; }
    .day-info p { margin: 0; color: #047857; font-weight: 500; font-size: 0.875rem; }
    .slots-container { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 0.75rem; max-height: 320px; overflow-y: auto; padding: 0.5rem 0; }
    .slot-btn { background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%); border: 2px solid #e2e8f0; padding: 0.875rem 0.5rem; border-radius: 12px; cursor: pointer; font-weight: 600; transition: all 0.3s ease; font-size: 0.875rem; color: #4a5568; }
    .slot-btn:hover { background: linear-gradient(135deg, #edf2f7 0%, #e2e8f0 100%); border-color: #cbd5e0; transform: translateY(-2px); box-shadow: 0 6px 20px rgba(0,0,0,0.15); }
    .slot-btn.selected { background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; border-color: #10b981; font-weight: 700; transform: translateY(-3px); box-shadow: 0 8px 25px rgba(16, 185, 129, 0.4); }
    .no-slots-msg { color: #718096; padding: 2rem 1rem; text-align: center; font-style: italic; display: flex; align-items: center; justify-content: center; gap: 0.5rem; background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%); border-radius: 12px; border: 2px solid #e2e8f0; grid-column: 1 / -1; }
    .selected-slot-info { background: linear-gradient(135deg, #d1fae5 0%, #ecfdf5 100%); border: 2px solid #10b981; border-radius: 15px; padding: 1.5rem; margin-bottom: 1.5rem; }
    .selected-slot-info h5 { margin: 0 0 1rem 0; color: #047857; font-size: 1.1rem; font-weight: 600; }
    .selected-slot-info p { margin: 0.5rem 0; color: #047857; font-weight: 500; font-size: 0.875rem; }
    .booking-form-section { border-top: 2px solid #e2e8f0; padding-top: 1.5rem; margin-top: 1.5rem; display: none; }
    .booking-form-section h4 { color: #2d3748; font-size: 1.1rem; font-weight: 600; margin-bottom: 1rem; }
    .form-group { display: flex; flex-direction: column; margin-bottom: 1.25rem; }
    .form-group label { font-size: 0.875rem; font-weight: 600; color: #4a5568; margin-bottom: 0.5rem; }
    .form-group input, .form-group textarea { width: 100%; padding: 0.875rem; border: 2px solid #e2e8f0; border-radius: 10px; font-size: 1rem; transition: all 0.2s ease; font-family: inherit; }
    .form-group input:focus, .form-group textarea:focus { outline: none; border-color: #10b981; box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1); }
    .form-group textarea { resize: vertical; min-height: 90px; }
    .book-now-btn { width: 100%; background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; border: none; padding: 1.125rem; border-radius: 12px; font-size: 1.1rem; font-weight: 600; cursor: pointer; transition: all 0.3s ease; display: flex; align-items: center; justify-content: center; gap: 0.5rem; margin-top: 1.25rem; }
    .book-now-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 8px 25px rgba(16, 185, 129, 0.4); }
    .book-now-btn:disabled { background: #a0aec0; cursor: not-allowed; transform: none; box-shadow: none; }

    /* Questionnaire Styles */
    .questionnaire-screen { display: none; }
    .questionnaire-header { text-align: center; margin-bottom: 3rem; }
    .progress-indicator { display: flex; align-items: center; justify-content: center; margin-bottom: 2rem; }
    .step { display: flex; flex-direction: column; align-items: center; gap: 0.5rem; }
    .step-number { width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 600; color: white; }
    .step.completed .step-number { background: #10b981; }
    .step.active .step-number { background: #059669; }
    .step-label { font-size: 0.875rem; color: #64748b; font-weight: 500; }
    .progress-line { width: 100px; height: 2px; background: #e2e8f0; margin: 0 1rem; }
    .questionnaire-header h2 { font-size: 2rem; font-weight: 700; color: #1a202c; margin-bottom: 0.5rem; }
    .questionnaire-header p { font-size: 1.1rem; color: #64748b; }
    
    .client-questionnaire-form { max-width: 800px; margin: 0 auto; }
    .form-sections { display: flex; flex-direction: column; gap: 3rem; }
    .form-section { background: #f8fafc; border-radius: 16px; padding: 2rem; border: 1px solid #e2e8f0; }
    .form-section h3 { font-size: 1.25rem; font-weight: 600; color: #1a202c; margin-bottom: 1.5rem; display: flex; align-items: center; gap: 0.5rem; }
    .form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; }
    .form-group { display: flex; flex-direction: column; }
    .form-group.full-width { grid-column: 1 / -1; }
    .form-group label { font-size: 0.875rem; font-weight: 600; color: #374151; margin-bottom: 0.5rem; }
    .form-group input, .form-group select, .form-group textarea { width: 100%; padding: 0.875rem; border: 2px solid #d1d5db; border-radius: 10px; font-size: 1rem; transition: all 0.2s ease; font-family: inherit; background: white; }
    .form-group input:focus, .form-group select:focus, .form-group textarea:focus { outline: none; border-color: #10b981; box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1); }
    .form-group textarea { resize: vertical; min-height: 100px; }
    
    /* Range Slider Styles */
    .form-group input[type="range"] { height: 8px; background: linear-gradient(to right, #10b981, #059669); border-radius: 4px; outline: none; }
    .form-group input[type="range"]::-webkit-slider-thumb { appearance: none; width: 20px; height: 20px; border-radius: 50%; background: #10b981; cursor: pointer; }
    .range-labels { display: flex; justify-content: space-between; align-items: center; margin-top: 0.5rem; font-size: 0.875rem; color: #64748b; }
    .range-labels #clientSeriousnessValue { font-weight: 600; color: #10b981; }

    .form-actions { margin-top: 3rem; text-align: center; }
    .submit-questionnaire-btn { background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; border: none; padding: 1.25rem 3rem; border-radius: 12px; font-size: 1.1rem; font-weight: 600; cursor: pointer; transition: all 0.3s ease; }
    .submit-questionnaire-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 8px 25px rgba(16, 185, 129, 0.4); }
    .submit-questionnaire-btn:disabled { background: #a0aec0; cursor: not-allowed; transform: none; box-shadow: none; }

    .success-screen { text-align: center; padding: 3rem; background: #fff; border-radius: 20px; box-shadow: 0 25px 50px rgba(0,0,0,0.25); max-width: 600px; margin: 0 auto; display: none; }
    .success-icon { font-size: 4rem; margin-bottom: 1.5rem; }
    .success-screen h2 { font-size: 2rem; font-weight: 600; color: #1a202c; margin-bottom: 2rem; }
    .success-details { background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%); border: 2px solid #a7f3d0; border-radius: 15px; padding: 2rem; text-align: left; margin-bottom: 2rem; }
    .success-details p { margin: 0.75rem 0; color: #047857; line-height: 1.6; font-size: 0.95rem; }
    .success-details p strong { color: #065f46; font-weight: 600; }
    .next-steps { background: #ecfdf5; border: 2px solid #a7f3d0; border-radius: 15px; padding: 2rem; margin-bottom: 2rem; }
    .next-steps h3 { color: #047857; font-size: 1.1rem; margin-bottom: 1rem; }
    .next-steps p { color: #065f46; line-height: 1.6; }
    .book-another-btn { width: 100%; background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; border: none; padding: 1.125rem; border-radius: 12px; font-size: 1.1rem; font-weight: 600; cursor: pointer; transition: all 0.3s ease; }
    .book-another-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 25px rgba(16, 185, 129, 0.4); }

    @media (max-width: 900px) { .booking-container { padding: 1.25rem; } .booking-grid { grid-template-columns: 1fr; gap: 30px; } .slots-container { grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); } .form-grid { grid-template-columns: 1fr; } .form-section { padding: 1.5rem; } }
    @media (max-width: 480px) { .booking-container { padding: 1rem; } .booking-header h1 { font-size: 1.8rem; } .slots-container { grid-template-columns: repeat(2, 1fr); } .success-screen { padding: 2rem; } .success-screen h2 { font-size: 1.5rem; } .form-section { padding: 1rem; } }
  `,
  js: `(function(){window.appointmentState={currentDate:new Date(),selectedDate:null,selectedSlot:null,coachAvailability:null,availableSlots:[],coachId:null,appointmentDetails:null};var BASE_URL='https://api.funnelseye.com';var MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];function initializeAppointmentSystem(){window.appointmentState.coachId=localStorage.getItem('coachId')||'68862a5cb68c7496ffbf7d7c';var storedLeadId=localStorage.getItem('leadId')||'';var leadIdInput=document.getElementById('leadId');if(leadIdInput&&storedLeadId){leadIdInput.value=storedLeadId;}setupEventListeners();renderCalendar();fetchCoachAvailability();showCoachInfo();}function setupEventListeners(){var prevBtn=document.getElementById('prevMonth');var nextBtn=document.getElementById('nextMonth');var bookBtn=document.getElementById('bookNowBtn');var anotherBtn=document.getElementById('bookAnotherBtn');var questionnaireForm=document.getElementById('clientQuestionnaireForm');var seriousnessScale=document.getElementById('clientSeriousnessScale');if(prevBtn)prevBtn.addEventListener('click',previousMonth);if(nextBtn)nextBtn.addEventListener('click',nextMonth);if(bookBtn)bookBtn.addEventListener('click',bookAppointment);if(anotherBtn)anotherBtn.addEventListener('click',resetForm);if(questionnaireForm)questionnaireForm.addEventListener('submit',submitQuestionnaire);if(seriousnessScale){seriousnessScale.addEventListener('input',function(){var valueDisplay=document.getElementById('clientSeriousnessValue');if(valueDisplay)valueDisplay.textContent=this.value;});}}function showCoachInfo(){var coachInfo=document.getElementById('coachInfo');var displayCoachId=document.getElementById('displayCoachId');if(coachInfo)coachInfo.style.display='block';if(displayCoachId)displayCoachId.textContent=window.appointmentState.coachId;}function renderCalendar(){var currentMonthEl=document.getElementById('currentMonth');var calendarDays=document.getElementById('calendarDays');if(!currentMonthEl||!calendarDays){return;}var year=window.appointmentState.currentDate.getFullYear();var month=window.appointmentState.currentDate.getMonth();currentMonthEl.textContent=MONTHS[month]+' '+year;var firstDay=new Date(year,month,1);var lastDay=new Date(year,month+1,0);var daysInMonth=lastDay.getDate();var startingDayOfWeek=firstDay.getDay();calendarDays.innerHTML='';for(var i=0;i<startingDayOfWeek;i++){var emptyDay=document.createElement('div');emptyDay.className='calendar-day other-month';calendarDays.appendChild(emptyDay);}var today=new Date();for(var day=1;day<=daysInMonth;day++){var dayElement=document.createElement('div');dayElement.className='calendar-day';dayElement.textContent=day;var dateObj=new Date(year,month,day);var dateString=dateObj.toISOString().split('T')[0];dayElement.setAttribute('data-date',dateString);if(dateObj<today.setHours(0,0,0,0)){dayElement.classList.add('unavailable');}else{dayElement.classList.add('available');dayElement.addEventListener('click',(function(dateObj){return function(){selectDate(dateObj);};})(dateObj));}if(window.appointmentState.selectedDate&&dateObj.toDateString()===window.appointmentState.selectedDate.toDateString()){dayElement.classList.add('selected');}calendarDays.appendChild(dayElement);}}function previousMonth(){window.appointmentState.currentDate.setMonth(window.appointmentState.currentDate.getMonth()-1);renderCalendar();}function nextMonth(){window.appointmentState.currentDate.setMonth(window.appointmentState.currentDate.getMonth()+1);renderCalendar();}function selectDate(date){window.appointmentState.selectedDate=new Date(date);window.appointmentState.selectedSlot=null;var selectedDateDisplay=document.getElementById('selectedDateDisplay');if(selectedDateDisplay){selectedDateDisplay.textContent=window.appointmentState.selectedDate.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'});}renderCalendar();fetchAvailableSlots(window.appointmentState.selectedDate);hideBookingForm();}function fetchCoachAvailability(){showApiStatus('loading','Fetching coach availability...');fetch(BASE_URL+'/api/coach/'+window.appointmentState.coachId+'/availability',{headers:{'Accept':'application/json','Content-Type':'application/json'}}).then(function(response){if(!response.ok){throw new Error('Failed to fetch availability: '+response.status);}return response.json();}).then(function(result){if(result.success&&result.data){window.appointmentState.coachAvailability=result.data;displayCoachInfo(result.data);hideApiStatus();}else{throw new Error('Invalid availability data received');}}).catch(function(error){showApiStatus('error',error.message);window.appointmentState.coachAvailability={timeZone:'Asia/Kolkata',defaultAppointmentDuration:30,workingHours:[{dayOfWeek:1,startTime:'09:00',endTime:'17:00'},{dayOfWeek:2,startTime:'09:00',endTime:'17:00'},{dayOfWeek:3,startTime:'09:00',endTime:'17:00'},{dayOfWeek:4,startTime:'09:00',endTime:'17:00'},{dayOfWeek:5,startTime:'09:00',endTime:'17:00'}]};displayCoachInfo(window.appointmentState.coachAvailability);setTimeout(function(){hideApiStatus();},3000);});}function fetchAvailableSlots(date){if(!window.appointmentState.coachAvailability||!date)return;showApiStatus('loading','Fetching available slots...');var coachTimeZone=window.appointmentState.coachAvailability.timeZone||"Asia/Kolkata";var year=date.getFullYear();var month=String(date.getMonth()+1).padStart(2,'0');var day=String(date.getDate()).padStart(2,'0');var dateISO=year+'-'+month+'-'+day+'T00:00:00.000Z';var apiUrl=BASE_URL+'/api/coach/'+window.appointmentState.coachId+'/available-slots?date='+dateISO+'&timeZone='+encodeURIComponent(coachTimeZone);fetch(apiUrl,{headers:{'Accept':'application/json','Content-Type':'application/json'}}).then(function(response){if(!response.ok){if(response.status===404){displayAvailableSlots([]);hideApiStatus();return;}throw new Error('API Error '+response.status);}return response.json();}).then(function(result){if(result&&result.success&&Array.isArray(result.slots)){var processedSlots=result.slots.map(function(slot,index){return{id:'slot-'+Date.now()+'-'+index,startTime:slot.startTime,displayTime:formatTimeInTimezone(slot.startTime,coachTimeZone),duration:slot.duration||window.appointmentState.coachAvailability.defaultAppointmentDuration||30,timeZone:coachTimeZone,slotData:slot};});processedSlots.sort(function(a,b){return new Date(a.startTime)-new Date(b.startTime);});window.appointmentState.availableSlots=processedSlots;displayAvailableSlots(processedSlots);}else{var mockSlots=generateMockSlots(date,coachTimeZone);window.appointmentState.availableSlots=mockSlots;displayAvailableSlots(mockSlots);}hideApiStatus();}).catch(function(error){showApiStatus('error',error.message);var mockSlots=generateMockSlots(date,window.appointmentState.coachAvailability.timeZone||'Asia/Kolkata');window.appointmentState.availableSlots=mockSlots;displayAvailableSlots(mockSlots);setTimeout(function(){hideApiStatus();},3000);});}function generateMockSlots(date,timeZone){var slots=[];var times=['09:00','10:00','11:00','14:00','15:00','16:00'];times.forEach(function(time,index){var slotDate=new Date(date);var timeParts=time.split(':');slotDate.setHours(parseInt(timeParts[0]),parseInt(timeParts[1]),0,0);slots.push({id:'mock-slot-'+index,startTime:slotDate.toISOString(),displayTime:time,duration:30,timeZone:timeZone});});return slots;}function displayCoachInfo(availability){var coachTimezone=document.getElementById('coachTimezone');var sessionDuration=document.getElementById('sessionDuration');var workingHours=document.getElementById('workingHours');if(coachTimezone)coachTimezone.textContent=availability.timeZone||'Asia/Kolkata';if(sessionDuration)sessionDuration.textContent=availability.defaultAppointmentDuration||30;if(availability.workingHours&&availability.workingHours.length>0&&workingHours){var dayNames=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];var hoursHtml='<p><strong>📅 Working Schedule:</strong></p><ul>';availability.workingHours.forEach(function(wh){var isToday=wh.dayOfWeek===new Date().getDay();hoursHtml+='<li class="'+(isToday?'today-schedule':'')+'"><strong>'+dayNames[wh.dayOfWeek]+':</strong> '+wh.startTime+' - '+wh.endTime+'</li>';});hoursHtml+='</ul>';workingHours.innerHTML=hoursHtml;}}function displayAvailableSlots(slots){var container=document.getElementById('slotsContainer');var dayInfo=document.getElementById('dayInfo');if(!container)return;if(!window.appointmentState.coachAvailability||!window.appointmentState.coachAvailability.workingHours){container.innerHTML='<p class="no-slots-msg">❌ No working hours configured for this coach.</p>';return;}var selectedDayOfWeek=window.appointmentState.selectedDate?window.appointmentState.selectedDate.getDay():-1;var workingHoursToday=null;for(var i=0;i<window.appointmentState.coachAvailability.workingHours.length;i++){if(window.appointmentState.coachAvailability.workingHours[i].dayOfWeek===selectedDayOfWeek){workingHoursToday=window.appointmentState.coachAvailability.workingHours[i];break;}}if(workingHoursToday&&dayInfo){var daySchedule=document.getElementById('daySchedule');if(daySchedule){daySchedule.innerHTML='🕒 <strong>Today\\'s Schedule:</strong> '+workingHoursToday.startTime+' - '+workingHoursToday.endTime+' ('+window.appointmentState.coachAvailability.timeZone+')';}dayInfo.style.display='block';}else if(dayInfo){dayInfo.style.display='none';}if(!window.appointmentState.selectedDate){container.innerHTML='<p class="no-slots-msg">📅 Please select a date to view available slots</p>';return;}if(!workingHoursToday){container.innerHTML='<p class="no-slots-msg">😴 The coach is not available on this day.</p>';return;}if(slots.length===0){container.innerHTML='<p class="no-slots-msg">😔 No available slots for this day. Please select another date.</p>';return;}var slotsHtml='';slots.forEach(function(slot){slotsHtml+='<button class="slot-btn" data-slot-id="'+slot.id+'">🕐 '+slot.displayTime+'</button>';});container.innerHTML=slotsHtml;var slotButtons=container.querySelectorAll('.slot-btn');slotButtons.forEach(function(button){button.addEventListener('click',function(){var slotId=this.getAttribute('data-slot-id');selectSlot(slotId);});});}function selectSlot(slotId){for(var i=0;i<window.appointmentState.availableSlots.length;i++){if(window.appointmentState.availableSlots[i].id===slotId){window.appointmentState.selectedSlot=window.appointmentState.availableSlots[i];break;}}var slotButtons=document.querySelectorAll('.slot-btn');for(var j=0;j<slotButtons.length;j++){slotButtons[j].classList.remove('selected');}var selectedBtn=document.querySelector('[data-slot-id="'+slotId+'"]');if(selectedBtn){selectedBtn.classList.add('selected');}displaySelectedSlot();showBookingForm();}function displaySelectedSlot(){if(!window.appointmentState.selectedSlot)return;var slotDetails=document.getElementById('slotDetails');if(!slotDetails)return;var coachTimeZone=window.appointmentState.coachAvailability?window.appointmentState.coachAvailability.timeZone:'Asia/Kolkata';var detailsHtml='';detailsHtml+='<p><strong>Coach ID:</strong> '+window.appointmentState.coachId+'</p>';detailsHtml+='<p><strong>📅 Date:</strong> '+formatDateInTimezone(window.appointmentState.selectedSlot.startTime,coachTimeZone)+'</p>';detailsHtml+='<p><strong>🕐 Local Time:</strong> '+window.appointmentState.selectedSlot.displayTime+' ('+coachTimeZone+')</p>';detailsHtml+='<p><strong>⏱️ Duration:</strong> '+window.appointmentState.selectedSlot.duration+' minutes</p>';detailsHtml+='<p><strong>🌍 UTC Time:</strong> '+window.appointmentState.selectedSlot.startTime+'</p>';slotDetails.innerHTML=detailsHtml;}function showBookingForm(){var bookingForm=document.getElementById('bookingForm');if(bookingForm){bookingForm.style.display='block';}}function hideBookingForm(){var bookingForm=document.getElementById('bookingForm');if(bookingForm){bookingForm.style.display='none';}}function bookAppointment(){if(!window.appointmentState.selectedSlot){showApiStatus('error','Please select a time slot.');return;}var leadIdInput=document.getElementById('leadId');if(!leadIdInput||!leadIdInput.value.trim()){showApiStatus('error','Please enter your Lead ID.');return;}var bookBtn=document.getElementById('bookNowBtn');if(bookBtn){bookBtn.disabled=true;bookBtn.innerHTML='<span>⏳ Booking...</span>';}showApiStatus('loading','Booking your appointment...');var coachTimeZone=window.appointmentState.coachAvailability?window.appointmentState.coachAvailability.timeZone:"Asia/Kolkata";var notesInput=document.getElementById('notes');var notes=(notesInput?notesInput.value.trim():'')||"Initial consultation to discuss fitness goals and create a custom workout plan.";var payload={leadId:leadIdInput.value.trim(),startTime:window.appointmentState.selectedSlot.startTime,duration:window.appointmentState.selectedSlot.duration,notes:notes,timeZone:coachTimeZone};fetch(BASE_URL+'/api/coach/'+window.appointmentState.coachId+'/book',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(payload)}).then(function(response){return response.json().then(function(result){return{response:response,result:result};});}).then(function(data){if(data.response.ok&&data.result.success){window.appointmentState.appointmentDetails=data.result.appointmentDetails||data.result.data||data.result;showQuestionnaire();hideApiStatus();localStorage.setItem('leadId',leadIdInput.value.trim());}else{throw new Error(data.result.message||data.result.error||'Booking failed with status '+data.response.status);}}).catch(function(error){showApiStatus('error',error.message.indexOf('fetch')!==-1?'Network error. Please check your connection and try again.':error.message);}).finally(function(){if(bookBtn){bookBtn.disabled=false;bookBtn.innerHTML='<span>✅ Confirm Booking</span>';}});}function showQuestionnaire(){var bookingGrid=document.querySelector('.booking-grid');var questionnaireScreen=document.getElementById('questionnaireScreen');if(bookingGrid)bookingGrid.style.display='none';if(questionnaireScreen)questionnaireScreen.style.display='block';}function submitQuestionnaire(event){event.preventDefault();var form=document.getElementById('clientQuestionnaireForm');var formData=new FormData(form);var leadId=localStorage.getItem('leadId');if(!leadId){showApiStatus('error','Lead ID not found. Please try booking again.');return;}var submitBtn=form.querySelector('.submit-questionnaire-btn');if(submitBtn){submitBtn.disabled=true;submitBtn.innerHTML='<span>⏳ Submitting...</span>';}showApiStatus('loading','Submitting your assessment...');var questionnaireData={coachId:window.appointmentState.coachId,name:formData.get('fullName'),email:formData.get('email'),funnelName:"Fitness Consultation Form",leadTemperature:"Warm",source:"Web Form",targetAudience:"client",clientQuestions:{fullName:formData.get('fullName'),email:formData.get('email'),whatsappNumber:formData.get('whatsappNumber'),cityCountry:formData.get('cityCountry'),instagramUsername:formData.get('instagramUsername'),profession:formData.get('profession'),watchedVideo:formData.get('watchedVideo'),healthGoal:formData.get('healthGoal'),activityLevel:formData.get('activityLevel'),medicalConditions:formData.get('medicalConditions'),supplements:formData.get('supplements'),willingToInvest:formData.get('willingToInvest'),biggestObstacle:formData.get('biggestObstacle'),age:parseInt(formData.get('age')),seriousnessScale:parseInt(formData.get('seriousnessScale')),motivation:formData.get('motivation')}};fetch(BASE_URL+'/api/leads/'+leadId,{method:'PUT',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(questionnaireData)}).then(function(response){return response.json().then(function(result){return{response:response,result:result};});}).then(function(data){if(data.response.ok&&(data.result.success||data.response.status===200)){showFinalSuccess();hideApiStatus();}else{throw new Error(data.result.message||data.result.error||'Failed to submit assessment');}}).catch(function(error){showApiStatus('error',error.message.indexOf('fetch')!==-1?'Network error. Please check your connection and try again.':error.message);}).finally(function(){if(submitBtn){submitBtn.disabled=false;submitBtn.innerHTML='<span>🏁 Complete Health Assessment</span>';}});}function showFinalSuccess(){var questionnaireScreen=document.getElementById('questionnaireScreen');var successScreen=document.getElementById('successScreen');var successDetails=document.getElementById('successDetails');if(questionnaireScreen)questionnaireScreen.style.display='none';if(successScreen)successScreen.style.display='block';var successHtml='';if(window.appointmentState.appointmentDetails){var coachTimeZone=window.appointmentState.coachAvailability?window.appointmentState.coachAvailability.timeZone:'Asia/Kolkata';successHtml+='<p><strong>Appointment ID:</strong> '+(window.appointmentState.appointmentDetails._id||window.appointmentState.appointmentDetails.id||'Generated')+'</p>';successHtml+='<p><strong>Coach ID:</strong> '+(window.appointmentState.appointmentDetails.coachId||window.appointmentState.coachId)+'</p>';successHtml+='<p><strong>Date:</strong> '+formatDateInTimezone(window.appointmentState.appointmentDetails.startTime,coachTimeZone)+'</p>';successHtml+='<p><strong>Time:</strong> '+formatTimeInTimezone(window.appointmentState.appointmentDetails.startTime,coachTimeZone)+' ('+coachTimeZone+')</p>';successHtml+='<p><strong>Duration:</strong> '+window.appointmentState.appointmentDetails.duration+' minutes</p>';successHtml+='<p><strong>Health Assessment:</strong> ✅ Completed</p>';}else{successHtml+='<p><strong>Health Assessment:</strong> ✅ Successfully completed</p><p><strong>Status:</strong> Ready for review</p>';}if(successDetails)successDetails.innerHTML=successHtml;}function resetForm(){var bookingGrid=document.querySelector('.booking-grid');var successScreen=document.getElementById('successScreen');var questionnaireScreen=document.getElementById('questionnaireScreen');var notesInput=document.getElementById('notes');var form=document.getElementById('clientQuestionnaireForm');if(bookingGrid)bookingGrid.style.display='grid';if(successScreen)successScreen.style.display='none';if(questionnaireScreen)questionnaireScreen.style.display='none';if(notesInput)notesInput.value='';if(form)form.reset();window.appointmentState.selectedSlot=null;window.appointmentState.appointmentDetails=null;hideBookingForm();hideApiStatus();if(window.appointmentState.selectedDate&&window.appointmentState.coachAvailability){fetchAvailableSlots(window.appointmentState.selectedDate);}}function showApiStatus(type,message){var statusEl=document.getElementById('apiStatus');var messageEl=document.getElementById('statusMessage');if(!statusEl||!messageEl)return;statusEl.className='api-status '+type;var icon='';if(type==='loading')icon='⏳ ';if(type==='error')icon='❌ ';if(type==='success')icon='✅ ';messageEl.innerHTML=icon+message;}function hideApiStatus(){var statusEl=document.getElementById('apiStatus');if(statusEl){statusEl.style.display='none';}}function formatTimeInTimezone(utcTimeString,targetTimezone){if(!utcTimeString||!targetTimezone)return '';try{var utcDate=new Date(utcTimeString);if(isNaN(utcDate.getTime())){return '';}return utcDate.toLocaleTimeString('en-US',{timeZone:targetTimezone,hour:'2-digit',minute:'2-digit',hour12:true});}catch(error){return utcTimeString;}}function formatDateInTimezone(utcTimeString,targetTimezone){if(!utcTimeString||!targetTimezone)return '';try{var utcDate=new Date(utcTimeString);if(isNaN(utcDate.getTime())){return '';}return utcDate.toLocaleDateString('en-US',{timeZone:targetTimezone,weekday:'long',year:'numeric',month:'long',day:'numeric'});}catch(error){return '';}}window.selectSlot=selectSlot;window.initializeBookingSystem=initializeAppointmentSystem;if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',initializeAppointmentSystem);}else{initializeAppointmentSystem();}})();`
},




  
  'quick_appointment': {
    name: 'Quick Appointment',
    description: 'Simple and fast appointment booking form with API integration.',
    thumbnail: 'https://placehold.co/400x300/10b981/ffffff?text=Quick+Booking',
    html: `
      <div class="quick-appointment">
        <div class="appointment-container">
          <div class="appointment-header">
            <h1>Book Your Appointment</h1>
            <p>Quick and easy scheduling in just a few clicks</p>
          </div>
          
          <div class="api-status" id="quickApiStatus" style="display: none;">
            <div class="status-message" id="quickStatusMessage"></div>
          </div>
          
          <form class="appointment-form" id="quickAppointmentForm">
            <div class="form-row">
              <div class="form-group">
                <label>Select Date</label>
                <input type="date" id="quickAppointmentDate" required>
              </div>
              <div class="form-group">
                <label>Select Time</label>
                <select id="quickAppointmentTime" required>
                  <option value="">Choose time</option>
                  <option value="09:00">9:00 AM</option>
                  <option value="10:00">10:00 AM</option>
                  <option value="11:00">11:00 AM</option>
                  <option value="14:00">2:00 PM</option>
                  <option value="15:00">3:00 PM</option>
                  <option value="16:00">4:00 PM</option>
                </select>
              </div>
            </div>
            
            <div class="form-row">
              <div class="form-group">
                <label>Full Name</label>
                <input type="text" id="quickFullName" placeholder="Enter your full name" required>
              </div>
              <div class="form-group">
                <label>Email</label>
                <input type="email" id="quickEmail" placeholder="Enter your email" required>
              </div>
            </div>
            
            <div class="form-group">
              <label>Lead ID</label>
              <input type="text" id="quickLeadId" placeholder="Enter your Lead ID" required>
            </div>
            
            <div class="form-group">
              <label>Phone Number</label>
              <input type="tel" id="quickPhone" placeholder="Enter your phone number" required>
            </div>
            
            <div class="form-group">
              <label>Service Type</label>
              <select id="quickServiceType" required>
                <option value="">Choose service</option>
                <option value="consultation">Consultation</option>
                <option value="strategy">Strategy Session</option>
                <option value="analysis">Analysis</option>
              </select>
            </div>
            
            <div class="form-group">
              <label>Message (Optional)</label>
              <textarea id="quickMessage" placeholder="Any specific requirements or questions?"></textarea>
            </div>
            
            <button type="submit" class="submit-button" id="quickSubmitBtn">
              <span>Book Appointment</span>
            </button>
          </form>
          
          <div class="appointment-info">
            <div class="info-item">
              <span class="info-icon">📅</span>
              <span>Flexible rescheduling</span>
            </div>
            <div class="info-item">
              <span class="info-icon">✉️</span>
              <span>Email confirmation</span>
            </div>
            <div class="info-item">
              <span class="info-icon">🔔</span>
              <span>SMS reminders</span>
            </div>
          </div>

          <div class="success-screen" id="quickSuccessScreen" style="display: none;">
            <div class="success-icon">✅</div>
            <h2>🎉 Appointment Booked Successfully!</h2>
            <div class="success-details" id="quickSuccessDetails"></div>
            <button class="book-another-btn" id="quickBookAnotherBtn">📅 Book Another Appointment</button>
          </div>
        </div>
      </div>
    `,
    css: `
      .quick-appointment {
        min-height: 100vh;
        background: linear-gradient(135deg, #10b981 0%, #059669 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
        font-family: 'Inter', sans-serif;
      }
      
      .appointment-container {
        background: white;
        border-radius: 20px;
        padding: 50px;
        max-width: 700px;
        width: 100%;
        box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        position: relative;
      }
      
      .appointment-header {
        text-align: center;
        margin-bottom: 40px;
      }
      
      .appointment-header h1 {
        font-size: 2.5rem;
        font-weight: 800;
        color: #1e293b;
        margin-bottom: 15px;
      }
      
      .appointment-header p {
        font-size: 1.2rem;
        color: #64748b;
      }

      .api-status {
        padding: 0.75rem 1rem;
        border-radius: 8px;
        margin-bottom: 1.5rem;
        display: none;
        align-items: center;
        gap: 0.5rem;
        font-weight: 500;
        font-size: 0.875rem;
      }

      .api-status.loading {
        background-color: #ebf8ff;
        color: #3182ce;
        border: 1px solid #bee3f8;
        display: flex;
      }

      .api-status.error {
        background-color: #fff5f5;
        color: #e53e3e;
        border: 1px solid #feb2b2;
        display: flex;
      }

      .api-status.success {
        background-color: #f0fff4;
        color: #38a169;
        border: 1px solid #c6f6d5;
        display: flex;
      }
      
      .appointment-form {
        margin-bottom: 40px;
      }
      
      .form-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 20px;
        margin-bottom: 20px;
      }
      
      .form-group {
        margin-bottom: 20px;
      }
      
      .form-group label {
        display: block;
        margin-bottom: 8px;
        font-weight: 500;
        color: #1e293b;
      }
      
      .form-group input,
      .form-group select,
      .form-group textarea {
        width: 100%;
        padding: 12px;
        border: 1px solid #e2e8f0;
        border-radius: 8px;
        font-size: 1rem;
        transition: border-color 0.3s ease;
      }
      
      .form-group input:focus,
      .form-group select:focus,
      .form-group textarea:focus {
        outline: none;
        border-color: #10b981;
      }
      
      .form-group textarea {
        resize: vertical;
        min-height: 100px;
      }
      
      .submit-button {
        width: 100%;
        background: linear-gradient(135deg, #10b981, #059669);
        color: white;
        border: none;
        padding: 18px;
        border-radius: 12px;
        font-size: 1.1rem;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        text-transform: uppercase;
        letter-spacing: 1px;
        box-shadow: 0 4px 15px rgba(16, 185, 129, 0.3);
      }
      
      .submit-button:hover:not(:disabled) {
        transform: translateY(-2px);
        box-shadow: 0 6px 20px rgba(16, 185, 129, 0.5);
      }

      .submit-button:disabled {
        opacity: 0.7;
        cursor: not-allowed;
        transform: none;
      }
      
      .appointment-info {
        display: flex;
        justify-content: space-around;
        padding-top: 30px;
        border-top: 1px solid #e2e8f0;
      }
      
      .info-item {
        display: flex;
        align-items: center;
        gap: 10px;
        color: #64748b;
        font-size: 0.95rem;
      }
      
      .info-icon {
        font-size: 1.2rem;
      }

      .success-screen {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: white;
        display: none;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        padding: 3rem;
        border-radius: 20px;
      }

      .success-icon {
        font-size: 4rem;
        margin-bottom: 1.5rem;
      }

      .success-screen h2 {
        font-size: 2rem;
        font-weight: 600;
        color: #1e293b;
        margin-bottom: 2rem;
      }

      .success-details {
        background: linear-gradient(135deg, #f0fff4 0%, #e6fffa 100%);
        border: 2px solid #c6f6d5;
        border-radius: 15px;
        padding: 2rem;
        text-align: left;
        margin-bottom: 2rem;
        width: 100%;
        max-width: 500px;
      }

      .success-details p {
        margin: 0.75rem 0;
        color: #2f855a;
        line-height: 1.6;
        font-size: 0.95rem;
      }

      .success-details p strong {
        color: #276749;
        font-weight: 600;
      }

      .book-another-btn {
        background: linear-gradient(135deg, #10b981, #059669);
        color: white;
        border: none;
        padding: 1.125rem 2rem;
        border-radius: 12px;
        font-size: 1.1rem;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
      }

      .book-another-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(16, 185, 129, 0.4);
      }
      
      @media (max-width: 768px) {
        .appointment-container {
          padding: 40px 20px;
        }
        
        .appointment-header h1 {
          font-size: 2rem;
        }
        
        .form-row {
          grid-template-columns: 1fr;
        }
        
        .appointment-info {
          flex-direction: column;
          gap: 15px;
          text-align: center;
        }

        .success-screen {
          padding: 2rem;
        }

        .success-screen h2 {
          font-size: 1.5rem;
        }
      }
    `,
    js: `
      (function() {
        console.log('🚀 Quick appointment system starting...');
        
        var quickCoachId = null;
        var QUICK_BASE_URL = 'https://api.funnelseye.com';

        function initializeQuickAppointment() {
          console.log('📅 Initializing quick appointment system...');
          
          quickCoachId = localStorage.getItem('coachId') || '68862a5cb68c7496ffbf7d7c';
          var storedLeadId = localStorage.getItem('leadId') || '';
          
          var leadIdInput = document.getElementById('quickLeadId');
          if (leadIdInput && storedLeadId) {
            leadIdInput.value = storedLeadId;
          }
          
          var dateInput = document.getElementById('quickAppointmentDate');
          if (dateInput) {
            var today = new Date().toISOString().split('T')[0];
            dateInput.min = today;
          }
          
          console.log('Quick Coach ID:', quickCoachId);
          
          var form = document.getElementById('quickAppointmentForm');
          var anotherBtn = document.getElementById('quickBookAnotherBtn');
          
          if (form) form.addEventListener('submit', handleQuickBooking);
          if (anotherBtn) anotherBtn.addEventListener('click', resetQuickForm);
        }

        function handleQuickBooking(e) {
          e.preventDefault();
          
          var submitBtn = document.getElementById('quickSubmitBtn');
          
          var appointmentDate = document.getElementById('quickAppointmentDate').value;
          var appointmentTime = document.getElementById('quickAppointmentTime').value;
          var leadId = document.getElementById('quickLeadId').value.trim();
          var fullName = document.getElementById('quickFullName').value.trim();
          var email = document.getElementById('quickEmail').value.trim();
          var phone = document.getElementById('quickPhone').value.trim();
          var serviceType = document.getElementById('quickServiceType').value;
          var message = document.getElementById('quickMessage').value.trim();
          
          if (!appointmentDate || !appointmentTime || !leadId || !fullName || !email || !phone || !serviceType) {
            showQuickStatus('error', 'Please fill in all required fields.');
            return;
          }
          
          if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span>⏳ Booking...</span>';
          }
          showQuickStatus('loading', 'Booking your appointment...');
          
          var startDateTime = new Date(appointmentDate + 'T' + appointmentTime + ':00');
          var startTimeUTC = startDateTime.toISOString();
          
          var payload = {
            leadId: leadId,
            startTime: startTimeUTC,
            duration: 30,
            notes: message || serviceType + ' appointment for ' + fullName + '. Contact: ' + email + ', ' + phone,
            timeZone: "Asia/Kolkata",
            customerInfo: {
              name: fullName,
              email: email,
              phone: phone,
              serviceType: serviceType
            }
          };

          console.log('📝 Quick booking request:', payload);
          
          fetch(QUICK_BASE_URL + '/api/coach/' + quickCoachId + '/book', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json'
            },
            body: JSON.stringify(payload)
          })
          .then(function(response) {
            return response.json().then(function(result) {
              return { response: response, result: result };
            });
          })
          .then(function(data) {
            console.log('📋 Quick booking response:', data.result);
            
            if (data.response.ok && data.result.success) {
              var appointmentDetails = data.result.appointmentDetails || data.result.data || data.result;
              showQuickBookingSuccess(appointmentDetails, {
                name: fullName,
                email: email,
                phone: phone,
                serviceType: serviceType
              });
              
              localStorage.setItem('leadId', leadId);
              
            } else {
              throw new Error(data.result.message || data.result.error || 'Booking failed with status ' + data.response.status);
            }
          })
          .catch(function(error) {
            console.error('❌ Quick booking error:', error);
            showQuickStatus('error', error.message.indexOf('fetch') !== -1
              ? 'Network error. Please check your connection and try again.' 
              : error.message);
          })
          .finally(function() {
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.innerHTML = '<span>Book Appointment</span>';
            }
          });
        }

        function showQuickStatus(type, message) {
          var statusEl = document.getElementById('quickApiStatus');
          var messageEl = document.getElementById('quickStatusMessage');
          
          if (!statusEl || !messageEl) return;
          
          statusEl.className = 'api-status ' + type;
          
          var icon = '';
          if (type === 'loading') icon = '⏳ ';
          if (type === 'error') icon = '❌ ';
          if (type === 'success') icon = '✅ ';
          
          messageEl.innerHTML = icon + message;
          
          if (type !== 'loading') {
            setTimeout(function() {
              statusEl.style.display = 'none';
            }, 5000);
          }
        }

        function showQuickBookingSuccess(appointmentDetails, customerInfo) {
          var successDetails = document.getElementById('quickSuccessDetails');
          var successScreen = document.getElementById('quickSuccessScreen');
          
          if (!successDetails || !successScreen) return;
          
          var successHtml = '';
          successHtml += '<p><strong>Appointment ID:</strong> ' + (appointmentDetails._id || appointmentDetails.id || 'Generated') + '</p>';
          successHtml += '<p><strong>Customer Name:</strong> ' + customerInfo.name + '</p>';
          successHtml += '<p><strong>Email:</strong> ' + customerInfo.email + '</p>';
          successHtml += '<p><strong>Phone:</strong> ' + customerInfo.phone + '</p>';
          successHtml += '<p><strong>Service:</strong> ' + customerInfo.serviceType + '</p>';
          successHtml += '<p><strong>Coach ID:</strong> ' + (appointmentDetails.coachId || quickCoachId) + '</p>';
          successHtml += '<p><strong>Lead ID:</strong> ' + appointmentDetails.leadId + '</p>';
          successHtml += '<p><strong>Date & Time:</strong> ' + new Date(appointmentDetails.startTime).toLocaleString() + '</p>';
          successHtml += '<p><strong>Duration:</strong> ' + appointmentDetails.duration + ' minutes</p>';
          successHtml += '<p><strong>Status:</strong> ✅ Confirmed</p>';
          if (appointmentDetails.notes) {
            successHtml += '<p><strong>Notes:</strong> ' + appointmentDetails.notes + '</p>';
          }
          
          successDetails.innerHTML = successHtml;
          successScreen.style.display = 'flex';
        }

        function resetQuickForm() {
          var successScreen = document.getElementById('quickSuccessScreen');
          var form = document.getElementById('quickAppointmentForm');
          var statusEl = document.getElementById('quickApiStatus');
          
          if (successScreen) successScreen.style.display = 'none';
          if (form) form.reset();
          if (statusEl) statusEl.style.display = 'none';
          
          var storedLeadId = localStorage.getItem('leadId') || '';
          var leadIdInput = document.getElementById('quickLeadId');
          if (leadIdInput && storedLeadId) {
            leadIdInput.value = storedLeadId;
          }
          
          var dateInput = document.getElementById('quickAppointmentDate');
          if (dateInput) {
            var today = new Date().toISOString().split('T')[0];
            dateInput.min = today;
          }
        }

        window.initializeQuickAppointment = initializeQuickAppointment;
        window.resetQuickForm = resetQuickForm;
        
        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', initializeQuickAppointment);
        } else {
          initializeQuickAppointment();
        }
        
        console.log('✅ Quick appointment system initialized');
      })();
    `
  }
},

  paymentTemplates: {
    'modern_checkout': {
      name: 'Modern Checkout',
      description: 'Sleek and secure checkout page with order summary.',
      thumbnail: 'https://placehold.co/400x300/8b5cf6/ffffff?text=Modern+Checkout',
      html: `
        <div class="modern-checkout">
          <div class="checkout-container">
            <div class="checkout-header">
              <h1>Complete Your Order</h1>
              <p>Secure checkout with 256-bit SSL encryption</p>
            </div>
            
            <div class="checkout-grid">
              <div class="payment-section">
                <div class="section-header">
                  <h2>Payment Information</h2>
                  <div class="security-badge">
                    <span class="security-icon">🔒</span>
                    <span>Secure Payment</span>
                  </div>
                </div>
                
                <div class="payment-methods">
                  <div class="method-tabs">
                    <button class="method-tab active" data-method="card">
                      <span class="tab-icon">💳</span>
                      Card
                    </button>
                    <button class="method-tab" data-method="upi">
                      <span class="tab-icon">📱</span>
                      UPI
                    </button>
                    <button class="method-tab" data-method="wallet">
                      <span class="tab-icon">💰</span>
                      Wallet
                    </button>
                  </div>
                  
                  <div class="method-content active" id="card-method">
                    <form class="payment-form">
                      <div class="form-group">
                        <label>Card Number</label>
                        <input type="text" placeholder="1234 5678 9012 3456" maxlength="19">
                        <div class="card-icons">
                          <span class="card-icon">💳</span>
                          <span class="card-icon">💳</span>
                          <span class="card-icon">💳</span>
                        </div>
                      </div>
                      
                      <div class="form-row">
                        <div class="form-group">
                          <label>Expiry Date</label>
                          <input type="text" placeholder="MM/YY" maxlength="5">
                        </div>
                        <div class="form-group">
                          <label>CVV</label>
                          <input type="text" placeholder="123" maxlength="3">
                        </div>
                      </div>
                      
                      <div class="form-group">
                        <label>Cardholder Name</label>
                        <input type="text" placeholder="John Doe">
                      </div>
                      
                      <div class="form-group">
                        <label>
                          <input type="checkbox" checked>
                          Save this card for future purchases
                        </label>
                      </div>
                    </form>
                  </div>
                  
                  <div class="method-content" id="upi-method">
                    <div class="upi-section">
                      <div class="form-group">
                        <label>UPI ID</label>
                        <input type="text" placeholder="yourname@upi">
                      </div>
                      <div class="qr-section">
                        <div class="qr-code">
                          <div class="qr-placeholder">QR Code</div>
                        </div>
                        <p>Scan QR code with any UPI app</p>
                      </div>
                    </div>
                  </div>
                  
                  <div class="method-content" id="wallet-method">
                    <div class="wallet-options">
                      <div class="wallet-option">
                        <span class="wallet-icon">💳</span>
                        <span>Paytm Wallet</span>
                        <span class="wallet-balance">₹5,000</span>
                      </div>
                      <div class="wallet-option">
                        <span class="wallet-icon">💰</span>
                        <span>Amazon Pay</span>
                        <span class="wallet-balance">₹2,500</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div class="billing-address">
                  <h3>Billing Address</h3>
                  <div class="form-row">
                    <div class="form-group">
                      <label>First Name</label>
                      <input type="text" placeholder="John">
                    </div>
                    <div class="form-group">
                      <label>Last Name</label>
                      <input type="text" placeholder="Doe">
                    </div>
                  </div>
                  <div class="form-group">
                    <label>Address</label>
                    <input type="text" placeholder="123 Main Street">
                  </div>
                  <div class="form-row">
                    <div class="form-group">
                      <label>City</label>
                      <input type="text" placeholder="Mumbai">
                    </div>
                    <div class="form-group">
                      <label>PIN Code</label>
                      <input type="text" placeholder="400001">
                    </div>
                  </div>
                </div>
              </div>
              
              <div class="order-summary">
                <div class="summary-header">
                  <h2>Order Summary</h2>
                </div>
                
                <div class="order-items">
                  <div class="order-item">
                    <div class="item-image">
                      <img src="https://placehold.co/80x80/8b5cf6/ffffff?text=Product" alt="Product">
                    </div>
                    <div class="item-details">
                      <h4>Premium Business Course</h4>
                      <p>Digital Product</p>
                      <span class="item-quantity">Qty: 1</span>
                    </div>
                    <div class="item-price">₹2,500</div>
                  </div>
                  
                  <div class="order-item">
                    <div class="item-image">
                      <img src="https://placehold.co/80x80/10b981/ffffff?text=Bonus" alt="Bonus">
                    </div>
                    <div class="item-details">
                      <h4>Bonus Templates</h4>
                      <p>Free with purchase</p>
                      <span class="item-quantity">Qty: 1</span>
                    </div>
                    <div class="item-price">Free</div>
                  </div>
                </div>
                
                <div class="promo-section">
                  <div class="promo-input">
                    <input type="text" placeholder="Enter promo code">
                    <button class="apply-btn">Apply</button>
                  </div>
                </div>
                
                <div class="order-totals">
                  <div class="total-row">
                    <span>Subtotal:</span>
                    <span>₹2,500</span>
                  </div>
                  <div class="total-row">
                    <span>Discount:</span>
                    <span class="discount">-₹500</span>
                  </div>
                  <div class="total-row">
                    <span>Tax:</span>
                    <span>₹360</span>
                  </div>
                  <div class="total-row final-total">
                    <span>Total:</span>
                    <span>₹2,360</span>
                  </div>
                </div>
                
                <div class="guarantees">
                  <div class="guarantee-item">
                    <span class="guarantee-icon">🛡️</span>
                    <span>30-day money-back guarantee</span>
                  </div>
                  <div class="guarantee-item">
                    <span class="guarantee-icon">🔒</span>
                    <span>SSL secured checkout</span>
                  </div>
                  <div class="guarantee-item">
                    <span class="guarantee-icon">⚡</span>
                    <span>Instant digital delivery</span>
                  </div>
                </div>
                
                <button class="checkout-button">Complete Payment</button>
              </div>
            </div>
          </div>
        </div>
      `,
      css: `
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        .modern-checkout {
          min-height: 100vh;
          background: linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%);
          font-family: 'Inter', sans-serif;
          padding: 20px;
        }
        
        .checkout-container {
          max-width: 1200px;
          margin: 0 auto;
        }
        
        .checkout-header {
          text-align: center;
          margin-bottom: 40px;
        }
        
        .checkout-header h1 {
          font-size: 2.5rem;
          font-weight: 800;
          color: #1e293b;
          margin-bottom: 10px;
        }
        
        .checkout-header p {
          color: #64748b;
          font-size: 1.1rem;
        }
        
        .checkout-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
        }
        
        .payment-section,
        .order-summary {
          background: white;
          border-radius: 20px;
          padding: 40px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }
        
        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
        }
        
        .section-header h2 {
          font-size: 1.5rem;
          color: #1e293b;
        }
        
        .security-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #dcfce7;
          color: #166534;
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 0.9rem;
          font-weight: 500;
        }
        
        .method-tabs {
          display: flex;
          gap: 10px;
          margin-bottom: 30px;
        }
        
        .method-tab {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 8px;
          justify-content: center;
          padding: 12px;
          border: 1px solid #e2e8f0;
          background: white;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .method-tab:hover {
          background: #f8fafc;
        }
        
        .method-tab.active {
          background: #8b5cf6;
          color: white;
          border-color: #8b5cf6;
        }
        
        .method-content {
          display: none;
        }
        
        .method-content.active {
          display: block;
        }
        
        .form-group {
          margin-bottom: 20px;
          position: relative;
        }
        
        .form-group label {
          display: block;
          margin-bottom: 8px;
          font-weight: 500;
          color: #1e293b;
        }
        
        .form-group input,
        .form-group select {
          width: 100%;
          padding: 12px;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          font-size: 1rem;
          transition: border-color 0.3s ease;
        }
        
        .form-group input:focus,
        .form-group select:focus {
          outline: none;
          border-color: #8b5cf6;
        }
        
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        
        .card-icons {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          gap: 5px;
        }
        
        .billing-address {
          margin-top: 40px;
          padding-top: 30px;
          border-top: 1px solid #e2e8f0;
        }
        
        .billing-address h3 {
          color: #1e293b;
          margin-bottom: 20px;
        }
        
        .upi-section {
          text-align: center;
        }
        
        .qr-section {
          margin-top: 30px;
        }
        
        .qr-code {
          width: 150px;
          height: 150px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 15px;
        }
        
        .qr-placeholder {
          color: #64748b;
          font-size: 0.9rem;
        }
        
        .wallet-options {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
        
        .wallet-option {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 20px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .wallet-option:hover {
          background: #e0e7ff;
        }
        
        .wallet-balance {
          margin-left: auto;
          font-weight: 600;
          color: #10b981;
        }
        
        .summary-header h2 {
          color: #1e293b;
          font-size: 1.5rem;
          margin-bottom: 30px;
        }
        
        .order-items {
          margin-bottom: 30px;
        }
        
        .order-item {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 20px 0;
          border-bottom: 1px solid #e2e8f0;
        }
        
        .order-item:last-child {
          border-bottom: none;
        }
        
        .item-image img {
          width: 60px;
          height: 60px;
          border-radius: 8px;
        }
        
        .item-details {
          flex: 1;
        }
        
        .item-details h4 {
          color: #1e293b;
          margin-bottom: 5px;
        }
        
        .item-details p {
          color: #64748b;
          font-size: 0.9rem;
          margin-bottom: 5px;
        }
        
        .item-quantity {
          color: #64748b;
          font-size: 0.8rem;
        }
        
        .item-price {
          font-weight: 600;
          color: #1e293b;
        }
        
        .promo-section {
          margin-bottom: 30px;
          padding-bottom: 30px;
          border-bottom: 1px solid #e2e8f0;
        }
        
        .promo-input {
          display: flex;
          gap: 10px;
        }
        
        .promo-input input {
          flex: 1;
          padding: 12px;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
        }
        
        .apply-btn {
          background: #8b5cf6;
          color: white;
          border: none;
          padding: 12px 20px;
          border-radius: 8px;
          font-weight: 500;
          cursor: pointer;
          transition: background 0.3s ease;
        }
        
        .apply-btn:hover {
          background: #7c3aed;
        }
        
        .order-totals {
          margin-bottom: 30px;
        }
        
        .total-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 15px;
          font-size: 1rem;
        }
        
        .total-row:last-child {
          margin-bottom: 0;
        }
        
        .discount {
          color: #10b981;
        }
        
        .final-total {
          font-weight: 700;
          font-size: 1.2rem;
          color: #1e293b;
          padding-top: 15px;
          border-top: 1px solid #e2e8f0;
        }
        
        .guarantees {
          margin-bottom: 30px;
        }
        
        .guarantee-item {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 10px;
          color: #64748b;
          font-size: 0.95rem;
        }
        
        .checkout-button {
          width: 100%;
          background: linear-gradient(135deg, #8b5cf6, #7c3aed);
          color: white;
          border: none;
          padding: 18px;
          border-radius: 12px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          text-transform: uppercase;
          letter-spacing: 1px;
          box-shadow: 0 4px 15px rgba(139, 92, 246, 0.3);
        }
        
        .checkout-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(139, 92, 246, 0.5);
        }
        
        @media (max-width: 1024px) {
          .checkout-grid {
            grid-template-columns: 1fr;
          }
        }
        
        @media (max-width: 768px) {
          .payment-section,
          .order-summary {
            padding: 30px 20px;
          }
          
          .checkout-header h1 {
            font-size: 2rem;
          }
          
          .form-row {
            grid-template-columns: 1fr;
          }
          
          .method-tabs {
            flex-direction: column;
          }
        }
      `
    },
    'express_payment': {
      name: 'Express Payment',
      description: 'Fast and streamlined payment page for quick transactions.',
      thumbnail: 'https://placehold.co/400x300/059669/ffffff?text=Express+Pay',
      html: `
        <div class="express-payment">
          <div class="payment-container">
            <div class="payment-header">
              <h1>Express Checkout</h1>
              <p>Complete your purchase in seconds</p>
            </div>
            
            <div class="product-summary">
              <div class="product-info">
                <img src="https://placehold.co/100x100/059669/ffffff?text=Product" alt="Product">
                <div class="product-details">
                  <h3>Premium Course Bundle</h3>
                  <p>Digital Download</p>
                </div>
              </div>
              <div class="product-price">₹2,499</div>
            </div>
            
            <div class="express-options">
              <button class="express-btn google-pay">
                <span class="btn-icon">🎯</span>
                <span class="btn-text">Google Pay</span>
              </button>
              <button class="express-btn apple-pay">
                <span class="btn-icon">🍎</span>
                <span class="btn-text">Apple Pay</span>
              </button>
              <button class="express-btn paytm">
                <span class="btn-icon">💳</span>
                <span class="btn-text">Paytm</span>
              </button>
            </div>
            
            <div class="divider">
              <span>or pay with card</span>
            </div>
            
            <form class="payment-form">
              <div class="form-group">
                <input type="email" placeholder="Email address" required>
              </div>
              
              <div class="form-group">
                <input type="text" placeholder="Card number" required>
              </div>
              
              <div class="form-row">
                <div class="form-group">
                  <input type="text" placeholder="MM/YY" required>
                </div>
                <div class="form-group">
                  <input type="text" placeholder="CVV" required>
                </div>
              </div>
              
              <div class="form-group">
                <input type="text" placeholder="Name on card" required>
              </div>
              
              <button type="submit" class="pay-button">
                <span class="button-text">Pay ₹2,499</span>
                <span class="button-icon">🔒</span>
              </button>
            </form>
            
            <div class="trust-indicators">
              <div class="trust-item">
                <span class="trust-icon">🔒</span>
                <span>SSL Encrypted</span>
              </div>
              <div class="trust-item">
                <span class="trust-icon">🛡️</span>
                <span>Money Back Guarantee</span>
              </div>
              <div class="trust-item">
                <span class="trust-icon">⚡</span>
                <span>Instant Access</span>
              </div>
            </div>
          </div>
        </div>
      `,
      css: `
        .express-payment {
          min-height: 100vh;
          background: linear-gradient(135deg, #059669 0%, #047857 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          font-family: 'Inter', sans-serif;
        }
        
        .payment-container {
          background: white;
          border-radius: 20px;
          padding: 50px;
          max-width: 500px;
          width: 100%;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        }
        
        .payment-header {
          text-align: center;
          margin-bottom: 40px;
        }
        
        .payment-header h1 {
          font-size: 2.2rem;
          font-weight: 800;
          color: #1e293b;
          margin-bottom: 10px;
        }
        
        .payment-header p {
          color: #64748b;
          font-size: 1.1rem;
        }
        
        .product-summary {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 25px;
          background: #f8fafc;
          border-radius: 16px;
          margin-bottom: 30px;
          border: 1px solid #e2e8f0;
        }
        
        .product-info {
          display: flex;
          align-items: center;
          gap: 15px;
        }
        
        .product-info img {
          width: 60px;
          height: 60px;
          border-radius: 12px;
        }
        
        .product-details h3 {
          color: #1e293b;
          margin-bottom: 5px;
        }
        
        .product-details p {
          color: #64748b;
          font-size: 0.9rem;
        }
        
        .product-price {
          font-size: 1.5rem;
          font-weight: 700;
          color: #059669;
        }
        
        .express-options {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 30px;
        }
        
        .express-btn {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 15px 20px;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          background: white;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 1rem;
          font-weight: 500;
        }
        
        .express-btn:hover {
          background: #f8fafc;
          transform: translateY(-1px);
        }
        
        .express-btn.google-pay:hover {
          border-color: #4285f4;
        }
        
        .express-btn.apple-pay:hover {
          border-color: #000000;
        }
        
        .express-btn.paytm:hover {
          border-color: #00baf2;
        }
        
        .btn-icon {
          font-size: 1.2rem;
        }
        
        .divider {
          text-align: center;
          margin: 30px 0;
          position: relative;
          color: #64748b;
        }
        
        .divider::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 0;
          right: 0;
          height: 1px;
          background: #e2e8f0;
        }
        
        .divider span {
          background: white;
          padding: 0 20px;
          position: relative;
          z-index: 1;
        }
        
        .payment-form {
          margin-bottom: 30px;
        }
        
        .form-group {
          margin-bottom: 20px;
        }
        
        .form-group input {
          width: 100%;
          padding: 15px;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          font-size: 1rem;
          transition: border-color 0.3s ease;
        }
        
        .form-group input:focus {
          outline: none;
          border-color: #059669;
        }
        
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
        }
        
        .pay-button {
          width: 100%;
          background: linear-gradient(135deg, #059669, #047857);
          color: white;
          border: none;
          padding: 18px;
          border-radius: 12px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          text-transform: uppercase;
          letter-spacing: 1px;
          box-shadow: 0 4px 15px rgba(5, 150, 105, 0.3);
        }
        
        .pay-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(5, 150, 105, 0.5);
        }
        
        .trust-indicators {
          display: flex;
          justify-content: space-around;
          padding-top: 30px;
          border-top: 1px solid #e2e8f0;
        }
        
        .trust-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          text-align: center;
        }
        
        .trust-icon {
          font-size: 1.5rem;
        }
        
        .trust-item span:last-child {
          font-size: 0.9rem;
          color: #64748b;
          font-weight: 500;
        }
        
        @media (max-width: 768px) {
          .payment-container {
            padding: 40px 20px;
          }
          
          .payment-header h1 {
            font-size: 1.8rem;
          }
          
          .product-summary {
            flex-direction: column;
            gap: 20px;
            text-align: center;
          }
          
          .form-row {
            grid-template-columns: 1fr;
          }
          
          .trust-indicators {
            flex-direction: column;
            gap: 20px;
          }
        }
      `
    }
  }
};