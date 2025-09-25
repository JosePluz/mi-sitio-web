import React from 'react';

const FloatingPiece = ({ piece, onClick }) => {
    return (
        <div 
            className="floating-piece" 
            style={{
                position: 'absolute',
                top: piece.y,
                left: piece.x,
                transition: 'transform 0.5s',
                cursor: 'pointer'
            }}
            onClick={() => onClick(piece.message)}
        >
            {piece.content}
        </div>
    );
};

export default FloatingPiece;