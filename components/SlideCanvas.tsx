import React from 'react';
import { SlideData } from '../types';
import { IconRenderer } from './IconRenderer';

interface SlideCanvasProps {
  data: SlideData;
  onUpdate: (data: Partial<SlideData>) => void;
}

export const SlideCanvas: React.FC<SlideCanvasProps> = ({ data, onUpdate }) => {
  const safeId = data.id.replace(/[^a-zA-Z0-9]/g, '');
  const slideIdClass = `slide-${safeId}`;

  return (
    <div
      id={`slide-export-container-${data.id}`}
      className={`poster-root ${slideIdClass}`}
      dir="rtl"
      style={{ backgroundColor: data.backgroundColor }}
    >
      <style>
        {`
          .${slideIdClass} .poster-headline { color: ${data.primaryColor}; }
          .${slideIdClass} .poster-highlight { 
            background: linear-gradient(135deg, ${data.primaryColor} 0%, ${data.secondaryColor} 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
          .${slideIdClass} .poster-subheader { color: ${data.textColor}; }
          .${slideIdClass} .line-decorator { 
            background: linear-gradient(90deg, transparent 0%, ${data.secondaryColor} 50%, transparent 100%);
          }
          .${slideIdClass} .poster-point-icon { 
            background: linear-gradient(135deg, ${data.primaryColor}15 0%, ${data.secondaryColor}15 100%);
            color: ${data.primaryColor};
          }
          .${slideIdClass} .poster-point-title { color: ${data.textColor}; }
          .${slideIdClass} .poster-logo-text { color: ${data.primaryColor}; }
          .${slideIdClass} .poster-logo-bg { 
            background: linear-gradient(135deg, ${data.primaryColor}20 0%, ${data.secondaryColor}20 100%);
          }
          .${slideIdClass} .poster-logo-icon { color: ${data.primaryColor}; }
          .${slideIdClass} .poster-top-brand-text { 
            background: linear-gradient(135deg, ${data.primaryColor} 0%, ${data.charcoalBlack || '#0F172A'} 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
          .${slideIdClass} .poster-point::before {
            background: linear-gradient(90deg, ${data.primaryColor}, ${data.secondaryColor});
          }
          .${slideIdClass} .poster-dot {
            background-color: ${data.primaryColor};
          }
          ${data.customCss ? `.${slideIdClass} { ${data.customCss} }` : ''}
        `}
      </style>

      {/* Custom Logo (Top Left) - Modern Pill Shape */}
      {data.logoUrl && (
        <div className="poster-custom-logo-wrapper">
          <img
            src={data.logoUrl}
            alt="Logo"
            crossOrigin="anonymous"
            className="poster-custom-logo-img"
          />
        </div>
      )}

      {/* Arabic Brand (Top Left) - Glassmorphism Badge */}
      <div className="poster-top-left-brand">
         <span className="poster-top-brand-text">التاجر</span>
      </div>

      {/* English Brand (Top Right) - Glassmorphism Badge */}
      <div className="poster-top-right-brand">
         <span className="poster-top-brand-subtext">Al-Tajer</span>
      </div>

      {/* Top Decorative Waves - Minimalist */}
      <div className="decorative-bg">
        <svg viewBox="0 0 400 150" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path 
            d="M0 60C80 20 150 100 250 50C320 20 360 80 400 40V0H0V60Z" 
            fill={data.primaryColor}
            opacity="0.08"
          />
          <path 
            d="M0 80C100 40 200 120 300 70C350 45 380 90 400 70" 
            stroke={data.primaryColor} 
            strokeWidth="1"
            opacity="0.15"
          />
          <circle cx="350" cy="30" r="20" fill={data.secondaryColor} opacity="0.06" />
          <circle cx="50" cy="40" r="15" fill={data.secondaryColor} opacity="0.06" />
        </svg>
      </div>

      {/* Header Section - Modern Typography */}
      <div className="poster-header-container">
        <h1 className="poster-headline">
          {data.header}
        </h1>
        <h2 className="poster-highlight">
          {data.highlightedHeader}
        </h2>

        <div className="poster-subheader-wrapper">
          <div className="line-decorator"></div>
          <p className="poster-subheader">
            {data.subHeader}
          </p>
          <div className="line-decorator"></div>
        </div>
      </div>

      {/* Grid of Points - Modern Cards */}
      <div className="poster-points-grid">
        {data.points.map((point) => (
          <div key={point.id} className="poster-point">
            <div className="poster-point-icon">
              <IconRenderer name={point.icon} size={26} />
            </div>
            <p className="poster-point-title">
              {point.title}
            </p>
          </div>
        ))}
      </div>

      {/* Footer Image & Logos - Modern Design */}
      <div className="poster-footer">
        <div className="poster-image-container">
          <img
            src={data.footerImage}
            alt="Context"
            crossOrigin="anonymous"
            className="poster-footer-image"
          />
        </div>

        <div className="poster-logo-bar">
          <div className="poster-brand-group">
             <div className="poster-logo-bg">
                <IconRenderer name="Zap" size={14} className="poster-logo-icon" />
             </div>
             <span className="poster-logo-text">ريف Reef</span>
          </div>
          <div className="poster-decoration-dots">
             <div className="poster-dot"></div>
             <div className="poster-dot"></div>
             <div className="poster-dot"></div>
          </div>
        </div>
      </div>
    </div>
  );
};
