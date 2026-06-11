import React from 'react';
import { Activity } from 'lucide-react';

interface LogoProps {
  className?: string;
  iconSize?: number;
  hideText?: boolean;
  light?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = "", iconSize = 24, hideText = false, light = false }) => {
  // Using the newly provided vertical logo image
  const logoUrl = "https://storage.googleapis.com/app-studio-cloud-run-public-assets/h3nlzhf4w4pm6plpzvz32t/input_file_1.png";

  // Scale factors based on iconSize (default 24)
  const scale = iconSize / 24;

  return (
    <div className={`flex items-center group ${className}`}>
      <div className="flex items-center gap-3">
        {/* Icon Part (Top of the image) */}
        <div 
          className={`bg-no-repeat transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 ${
            light ? 'brightness-0 invert' : ''
          }`}
          style={{
            height: `${48 * scale}px`,
            width: `${48 * scale}px`,
            backgroundImage: `url(${logoUrl})`,
            backgroundSize: '100% 160%',
            backgroundPosition: 'center 0%',
          }}
        />

        {!hideText && (
          /* Text Part (Bottom of the image) */
          <div 
            className={`bg-no-repeat transition-all duration-500 ${
              light ? 'brightness-0 invert' : ''
            }`}
            style={{
              height: `${32 * scale}px`,
              width: `${128 * scale}px`,
              backgroundImage: `url(${logoUrl})`,
              backgroundSize: '100% 320%',
              backgroundPosition: 'center 92%',
            }}
          />
        )}
      </div>

      <style>{`
        .mix-blend-multiply {
          mix-blend-mode: multiply;
        }
      `}</style>
    </div>
  );
};

export default Logo;
