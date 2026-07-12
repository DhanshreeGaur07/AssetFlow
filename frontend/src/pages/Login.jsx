import React, { useEffect } from 'react';
import { Mail, Lock, CheckCircle2, Hexagon, Layers, ScanLine } from 'lucide-react';
import '../login.css'; // Import the isolated login styles

const Login = () => {
  useEffect(() => {
    // Add a class to body if we need to isolate global styles, though the container should handle it.
    document.body.style.margin = '0';
  }, []);

  return (
    <div className="login-layout">
      {/* LEFT SIDE */}
      <div className="login-left">
        <div className="login-brand">
          <div className="login-brand-icon">AF</div>
          AssetFlow
        </div>
        
        <div className="login-content">
          <div className="login-card">
            <h1 className="login-heading">Welcome Back</h1>
            <p className="login-subtitle">Sign in to continue managing your organization's assets.</p>

            <form onSubmit={(e) => e.preventDefault()}>
              <div className="login-form-group">
                <label className="login-label">Email Address</label>
                <div className="login-input-wrapper">
                  <Mail size={18} className="login-input-icon" />
                  <input type="email" className="login-input" placeholder="name@company.com" />
                </div>
              </div>

              <div className="login-form-group">
                <label className="login-label">Password</label>
                <div className="login-input-wrapper">
                  <Lock size={18} className="login-input-icon" />
                  <input type="password" className="login-input" placeholder="••••••••" />
                </div>
              </div>

              <div className="login-options">
                <label className="login-checkbox-wrapper">
                  <input type="checkbox" className="login-checkbox" />
                  Remember Me
                </label>
                <a href="#" className="login-forgot">Forgot Password?</a>
              </div>

              <button type="submit" className="login-btn-primary">
                Sign In
              </button>
            </form>

            <div className="login-divider">Continue with</div>

            <div className="login-social-grid">
              <button className="login-btn-social">
                {/* Simplified Google Icon SVG */}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Google
              </button>
              <button className="login-btn-social">
                {/* Simplified Microsoft Icon SVG */}
                <svg width="18" height="18" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 0H0V10H10V0Z" fill="#F25022"/>
                  <path d="M21 0H11V10H21V0Z" fill="#7FBA00"/>
                  <path d="M10 11H0V21H10V11Z" fill="#00A4EF"/>
                  <path d="M21 11H11V21H21V11Z" fill="#FFB900"/>
                </svg>
                Microsoft
              </button>
            </div>

            <div className="login-trust-indicators">
              <div className="login-trust-chip">
                <CheckCircle2 size={14} /> Secure Authentication
              </div>
              <div className="login-trust-chip">
                <CheckCircle2 size={14} /> Encrypted Connection
              </div>
              <div className="login-trust-chip">
                <CheckCircle2 size={14} /> Enterprise Access
              </div>
            </div>
          </div>
        </div>

        <div className="login-footer">
          <a href="#">Need help?</a>
          <a href="#">Contact your administrator</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms</a>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="login-right">
        {/* Subtle, elegant placeholder for the requested premium illustration */}
        <div className="login-illustration-placeholder">
          <Hexagon size={64} strokeWidth={1} />
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 8px 0', fontWeight: '500', color: 'var(--login-primary)' }}>Asset Lifecycle Flow</h3>
            <p style={{ margin: 0, fontSize: '13px' }}>Enterprise resource tracking</p>
          </div>
          <div style={{ display: 'flex', gap: '16px', marginTop: '24px', opacity: 0.5 }}>
             <Layers size={24} />
             <ScanLine size={24} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
