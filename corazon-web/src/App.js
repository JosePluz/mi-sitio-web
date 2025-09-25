import React, { useState } from 'react';
import Heart from './components/Heart';
import './styles/main.css';

function App() {
  const [selectedPiece, setSelectedPiece] = useState(null);

  const handlePieceClick = (piece) => {
    setSelectedPiece(piece);
  };

  return (
    <div className="App">
      {selectedPiece ? (
        <div className="zoomed-in">
          <h1>{selectedPiece.phrase}</h1>
        </div>
      ) : (
        <Heart onPieceClick={handlePieceClick} />
      )}
    </div>
  );
}

export default App;