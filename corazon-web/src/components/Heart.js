import React, { useState } from 'react';
import FloatingPiece from './FloatingPiece';
import './Heart.css'; // Asegúrate de crear este archivo para los estilos del corazón

const Heart = () => {
    const [exploded, setExploded] = useState(false);
    const pieces = Array.from({ length: 8 });

    const handleClick = () => {
        setExploded(true);
    };

    return (
        <div className={`heart-container ${exploded ? 'exploded' : ''}`} onClick={handleClick}>
            {exploded ? (
                pieces.map((_, index) => (
                    <FloatingPiece key={index} index={index} />
                ))
            ) : (
                <div className="heart" />
            )}
        </div>
    );
};

export default Heart;