// src/components/LaserScanner.tsx
import React from 'react';

const LaserScanner: React.FC = () => {
    return (
        <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
            <div
                className="absolute top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-fuchsia-400 to-transparent animate-laser-scan"
                style={{ left: '5%' }} // Posición inicial
            ></div>
        </div>
    );
};

export default LaserScanner;