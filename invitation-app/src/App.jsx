import React, { useState, useRef } from 'react';

export default function ValentinesInvitation() {
  // Change 'envelope' to 'success' to preview the letter carousel directly
  // Options: 'envelope', 'invitation', 'success', 'rejected'
  const [stage, setStage] = useState('envelope');
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [yesBtnScale, setYesBtnScale] = useState(1);
  const [noAttempts, setNoAttempts] = useState(0);
  const [currentLetterIndex, setCurrentLetterIndex] = useState(0);
  const noButtonRef = useRef(null);
  const cardRef = useRef(null);

  // Placeholder for letters - you can add your actual letter content here
  const letters = [
    {
      title: "Letter 1",
      content: "Hello Love, you are the sunshine in my life, the beat in my heart, and the reason for my smile. I can't wait to spend this Valentine's Day with you and create more beautiful memories together.",
      image: "public/img/cute.jpg"
    },
    {
      title: "Letter 2", 
      content: "In this season of love, I want you to know that my heart belongs to you. You are my forever Valentine, and I am so grateful to have you in my life. ",
      image: "public/img/justblue.jpg"
    },
    {
      title: "Letter 3",
      content: "Even though you always ragebaiting me always I will still love you and be your valentine, I hope you have a wonderful day and that we can continue to share love and laughter together for many more Valentine's Days to come.",
      image:"public/img/watt.jpg"
    },
    {
      title: "Letter 3",
      content:"Maybe this year is the year we finally get to meet in person, Maybe this year we can our binondo date and all of our plans I wish this year we can make it happen  ",
      image: "public/img/so-hot.jpg"
    },
    {
      title: "Letter 4",
      content:"This Valentine’s, let’s have our little movie date and eat our favorite food together. Even if we’re apart physically, I just want to enjoy your company. I love you so much, and I hope today feels as special as you are to me.",
      image: "public/img/pretty-eyes.jpg"
    }
  ];

  const nextLetter = () => {
    setCurrentLetterIndex((prev) => (prev + 1) % letters.length);
  };

  const prevLetter = () => {
    setCurrentLetterIndex((prev) => (prev - 1 + letters.length) % letters.length);
  };

  const openEnvelope = () => {
    setStage('invitation');
  };

  const handleNoButtonMove = (e) => {
    if (noButtonRef.current && stage === 'invitation') {
      // If they've tried too many times, let them click it
      if (noAttempts >= 5) {
        return;
      }
      
      e.preventDefault();
      
      // Button dimensions
      const buttonWidth = 140;
      const buttonHeight = 65;
      
      // Get card boundaries
      if (cardRef.current) {
        const cardRect = cardRef.current.getBoundingClientRect();
        
        // Define safe area within the card with generous padding
        const padding = 30;
        const minX = cardRect.left + padding;
        const maxX = cardRect.right - buttonWidth - padding;
        const minY = cardRect.top + padding + 150; // Extra padding from top for title
        const maxY = cardRect.bottom - buttonHeight - padding - 100; // Extra padding from bottom
        
        // Ensure we have valid bounds
        if (maxX > minX && maxY > minY) {
          const newX = minX + Math.random() * (maxX - minX);
          const newY = minY + Math.random() * (maxY - minY);
          setNoButtonPos({ x: newX, y: newY });
        }
      }
      
      setYesBtnScale(prev => Math.min(prev + 0.3, 2.5));
      setNoAttempts(prev => prev + 1);
    }
  };

  const handleNoClick = () => {
    if (noAttempts >= 5) {
      setStage('rejected');
    }
  };

  const handleTryAgain = () => {
    setStage('invitation');
    setNoButtonPos({ x: 0, y: 0 });
    setYesBtnScale(1);
    setNoAttempts(0);
  };

  const handleYesClick = () => {
    setStage('success');
  };

  return (
    <div style={{
      minHeight: '100vh',
      width: '100%',
      backgroundColor: '#f5b5b5',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: 'Caveat, cursive'
    }}>
      {/* Envelope Stage */}
      {stage === 'envelope' && (
        <div 
          style={{
            textAlign: 'center',
            cursor: 'pointer',
            animation: 'wiggle 2s ease-in-out infinite'
          }}
          onClick={openEnvelope}
        >
          {/* Better Hourglass SVG */}
          <svg width="280" height="350" viewBox="0 0 280 350" style={{ filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))', margin: '0 auto' }}>
            {/* Shadow */}
            <ellipse cx="140" cy="320" rx="80" ry="15" fill="rgba(0,0,0,0.1)" />
            
            {/* Wood frame bottom */}
            <rect x="75" y="275" width="130" height="15" fill="#8b4513" stroke="#333" strokeWidth="3" rx="3" />
            
            {/* Bottom glass bulb */}
            <path
              d="M 95 275 Q 95 260 110 245 L 170 245 Q 185 260 185 275 L 185 185 L 95 185 Z"
              fill="#e8f4f8"
              stroke="#333"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            
            {/* Top glass bulb */}
            <path
              d="M 95 185 L 185 185 L 185 95 Q 185 80 170 65 L 110 65 Q 95 80 95 95 Z"
              fill="#f5f9fa"
              stroke="#333"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            
            {/* Wood frame top */}
            <rect x="75" y="60" width="130" height="15" fill="#8b4513" stroke="#333" strokeWidth="3" rx="3" />
            
            {/* Red sand in bottom */}
            <ellipse cx="140" cy="265" rx="35" ry="8" fill="#e74c3c" opacity="0.9" />
            <path
              d="M 115 258 Q 130 265 140 266 Q 150 265 165 258 L 165 265 Q 150 268 140 268 Q 130 268 115 265 Z"
              fill="#c0392b"
            />
            
            {/* Falling sand particles */}
            <circle cx="140" cy="185" r="2" fill="#e74c3c" opacity="0.6" />
            <circle cx="138" cy="200" r="1.5" fill="#e74c3c" opacity="0.5" />
            <circle cx="142" cy="210" r="1.5" fill="#e74c3c" opacity="0.5" />
            
            {/* Heart in top chamber */}
            <path
              d="M 140 120 C 140 120 125 105 115 105 C 105 105 100 110 100 120 C 100 130 105 140 140 160 C 175 140 180 130 180 120 C 180 110 175 105 165 105 C 155 105 140 120 140 120 Z"
              fill="#e74c3c"
              stroke="#333"
              strokeWidth="2.5"
            />
            
            {/* Glass highlights */}
            <path d="M 100 100 Q 105 95 110 100" stroke="#fff" strokeWidth="2" fill="none" opacity="0.7" />
            <path d="M 100 250 Q 105 245 110 250" stroke="#fff" strokeWidth="2" fill="none" opacity="0.7" />
            
            {/* Connecting neck */}
            <path d="M 135 185 L 145 185" stroke="#333" strokeWidth="3" />
          </svg>
          
          <div style={{ marginTop: '2rem', animation: 'bounce 1s ease-in-out infinite' }}>
            <div style={{ display: 'inline-block', position: 'relative' }}>
              <svg width="180" height="60" viewBox="0 0 180 60">
                <path
                  d="M 10 10 L 15 15 L 165 15 L 170 10 L 170 40 L 165 45 L 95 45 L 88 52 L 85 45 L 15 45 L 10 40 Z"
                  fill="#fff"
                  stroke="#333"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <text 
                  x="90" 
                  y="32" 
                  fontSize="18" 
                  textAnchor="middle" 
                  fontFamily="Caveat, cursive" 
                  fontWeight="600" 
                  fill="#333"
                >
                  Click me!
                </text>
              </svg>
            </div>
          </div>
        </div>
      )}

      {/* Invitation Stage */}
      {stage === 'invitation' && (
        <div style={{ animation: 'fadeInBounce 0.6s ease-out' }}>
          {/* Notebook Paper */}
          <div 
            ref={cardRef}
            style={{
              position: 'relative',
              width: '90vw',
              maxWidth: '600px',
              minHeight: '650px',
              backgroundColor: 'white',
              boxShadow: '8px 8px 0 rgba(0,0,0,0.1)',
              borderLeft: '3px solid #e74c3c',
              border: '3px solid #333',
              borderRadius: '8px',
              padding: '2.5rem',
              transform: 'rotate(-1deg)'
            }}
          >
            {/* Hole punches */}
            <div style={{ position: 'absolute', left: '12px', top: '70px', width: '14px', height: '14px', borderRadius: '50%', border: '2px solid #333', backgroundColor: 'white', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)' }} />
            <div style={{ position: 'absolute', left: '12px', top: '200px', width: '14px', height: '14px', borderRadius: '50%', border: '2px solid #333', backgroundColor: 'white', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)' }} />
            <div style={{ position: 'absolute', left: '12px', top: '330px', width: '14px', height: '14px', borderRadius: '50%', border: '2px solid #333', backgroundColor: 'white', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)' }} />
            
            {/* Content */}
            <div style={{ marginLeft: '1.5rem' }}>
              {/* Doodle frame */}
              <div style={{ border: '2px dashed #333', borderRadius: '8px', padding: '0.75rem', marginBottom: '1.5rem', position: 'relative' }}>
                <div style={{ position: 'absolute', top: '-8px', left: '-8px', width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#ff69b4', border: '2px solid #333' }} />
                <div style={{ position: 'absolute', top: '-8px', right: '-8px', width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#ffc0cb', border: '2px solid #333' }} />
                <div style={{ position: 'absolute', bottom: '-8px', left: '-8px', width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#ffc0cb', border: '2px solid #333' }} />
                <div style={{ position: 'absolute', bottom: '-8px', right: '-8px', width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#ff69b4', border: '2px solid #333' }} />
                
                <h1 style={{
                  fontSize: '3rem',
                  fontFamily: 'Permanent Marker, cursive',
                  textAlign: 'center',
                  color: '#333',
                  textShadow: '3px 3px 0px #ffc0cb',
                  letterSpacing: '0.05em'
                }}>
                  YOU'RE INVITED!
                </h1>
              </div>

              {/* Arrow */}
              <svg width="60" height="40" style={{ margin: '0 auto 1rem', display: 'block' }}>
                <path d="M 30 5 L 32 25 L 30 27 L 28 25 Z" fill="#333" stroke="#333" strokeWidth="2" />
                <path d="M 30 27 L 22 20 M 30 27 L 38 20" stroke="#333" strokeWidth="2.5" strokeLinecap="round" />
              </svg>

              {/* Image Placeholder */}
              <div style={{
                width: '150px',
                height: '150px',
                margin: '0 auto 1rem',
                border: '2px dashed #ffc0cb',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#fff5f7',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <img src="public/img/like.jpg" alt="Pretty Eyes" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>

              {/* Message */}
              <p style={{ fontSize: '1.25rem', textAlign: 'center', marginBottom: '1.5rem', fontFamily: 'Caveat, cursive' }}>
                To <span style={{ textDecoration: 'underline wavy', textDecorationColor: '#ff69b4', fontWeight: 'bold' }}>OUR</span> 7th Monthsary and Valentine's Day ever!
              </p>

              {/* Date box */}
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
                <div style={{
                  border: '3px solid #333',
                  backgroundColor: 'white',
                  borderRadius: '8px',
                  padding: '1rem',
                  boxShadow: '4px 4px 0 rgba(0,0,0,0.2)',
                  transform: 'rotate(-1deg)'
                }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#6b7280', marginBottom: '0.25rem' }}>DATE:</div>
                  <div style={{ fontSize: '1.75rem', fontFamily: 'Caveat, cursive', fontWeight: 'bold', color: '#ff69b4' }}>FEB 14, 2026</div>
                </div>
              </div>

              {/* Question */}
              <p style={{
                fontSize: '1.875rem',
                textAlign: 'center',
                fontFamily: 'Caveat, cursive',
                fontWeight: 'bold',
                color: '#333',
                marginBottom: '1.5rem'
              }}>
                Will you be my Valentine?
              </p>

              {/* Buttons */}
              <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', alignItems: 'center', marginBottom: '1.5rem', minHeight: '80px', position: 'relative' }}>
                {/* YES Button */}
                <button
                  onClick={handleYesClick}
                  style={{
                    position: 'relative',
                    transform: `scale(${yesBtnScale}) rotate(${-2 + Math.random() * 4}deg)`,
                    transition: 'transform 0.3s ease',
                    cursor: 'pointer',
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    zIndex: 1
                  }}
                >
                  <div style={{ width: '140px', height: '65px', position: 'relative' }}>
                    <svg width="100%" height="100%" viewBox="0 0 140 65" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0 }}>
                      <path
                        d="M 6 6 L 10 10 L 130 10 L 134 6 L 134 55 L 130 59 L 10 59 L 6 55 Z"
                        fill="#4ade80"
                        stroke="#333"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span style={{
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.25rem',
                      fontFamily: 'Caveat, cursive',
                      fontWeight: 'bold',
                      color: '#333',
                      pointerEvents: 'none'
                    }}>
                      YES! ♥
                    </span>
                  </div>
                </button>

                {/* NO Button */}
                <button
                  ref={noButtonRef}
                  onMouseEnter={handleNoButtonMove}
                  onTouchStart={handleNoButtonMove}
                  onClick={handleNoClick}
                  style={{
                    position: noButtonPos.x !== 0 ? 'fixed' : 'relative',
                    left: noButtonPos.x !== 0 ? `${noButtonPos.x}px` : 'auto',
                    top: noButtonPos.y !== 0 ? `${noButtonPos.y}px` : 'auto',
                    transform: `rotate(${-3 + Math.random() * 6}deg)`,
                    opacity: Math.max(0.3, 1 - noAttempts * 0.15),
                    transition: 'all 0.3s ease',
                    cursor: noAttempts >= 5 ? 'pointer' : 'default',
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    zIndex: noButtonPos.x !== 0 ? 10 : 1
                  }}
                >
                  <div style={{ width: '140px', height: '65px', position: 'relative' }}>
                    <svg width="100%" height="100%" viewBox="0 0 140 65" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0 }}>
                      <path
                        d="M 6 6 L 10 10 L 130 10 L 134 6 L 134 55 L 130 59 L 10 59 L 6 55 Z"
                        fill="#f3f4f6"
                        stroke="#333"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span style={{
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.25rem',
                      fontFamily: 'Caveat, cursive',
                      fontWeight: 'bold',
                      color: '#333',
                      pointerEvents: 'none'
                    }}>
                      {noAttempts >= 5 ? 'Fine...' : 'No...'}
                    </span>
                  </div>
                </button>
              </div>

              {/* Scribbled notes */}
              {noAttempts > 0 && (
                <div style={{ position: 'relative', margin: '0 auto', width: '256px', height: '48px', animation: 'fadeInBounce 0.6s ease-out' }}>
                  <svg width="100%" height="100%" viewBox="0 0 256 48" style={{ position: 'absolute', inset: 0 }}>
                    <path
                      d="M 12 8 L 244 8 L 248 12 L 248 36 L 244 40 L 28 40 L 24 36 L 24 18 L 12 22 Z"
                      fill="#fef3c7"
                      stroke="#333"
                      strokeWidth="2"
                      strokeDasharray="3,2"
                    />
                  </svg>
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.875rem',
                    fontFamily: 'Caveat, cursive',
                    fontWeight: '600',
                    color: '#333'
                  }}>
                    {noAttempts === 1 && "Hey! That button moved! 😄"}
                    {noAttempts === 2 && "Come on, you know you want to!"}
                    {noAttempts === 3 && "Just say yes already! 💕"}
                    {noAttempts === 4 && "The YES button is getting bigger!"}
                    {noAttempts >= 5 && "Okay fine, you can click No... 😢"}
                  </div>
                </div>
              )}

              {/* Bottom doodles */}
              <svg width="100%" height="50" style={{ marginTop: '1rem' }}>
                <path d="M 50 25 Q 70 10 90 25 T 130 25" stroke="#ff69b4" strokeWidth="2" fill="none" />
                <circle cx="200" cy="25" r="5" fill="#ffc0cb" stroke="#333" strokeWidth="1.5" />
                <path d="M 250 15 L 270 25 L 260 40 Z" stroke="#ffb6c1" strokeWidth="2" fill="none" />
                <text x="350" y="30" fontSize="20" fontFamily="Caveat, cursive" fill="#333">♥ ♥</text>
              </svg>
            </div>
          </div>
        </div>
      )}

      {/* Rejected/Sad Stage */}
      {stage === 'rejected' && (
        <div style={{ position: 'relative', animation: 'fadeInBounce 0.6s ease-out' }}>
          <div style={{
            position: 'relative',
            width: '90vw',
            maxWidth: '600px',
            minHeight: '650px',
            backgroundColor: 'white',
            border: '4px solid #333',
            borderRadius: '12px',
            padding: '3rem',
            boxShadow: '10px 10px 0 rgba(0,0,0,0.15)',
            textAlign: 'center',
            transform: 'rotate(-1deg)'
          }}>
            {/* Sad cloud */}
            <svg width="200" height="150" style={{
              position: 'absolute',
              top: '-40px',
              left: '50%',
              transform: 'translateX(-50%)'
            }}>
              <ellipse cx="100" cy="80" rx="50" ry="40" fill="#d1d5db" stroke="#333" strokeWidth="3" />
              <ellipse cx="70" cy="90" rx="35" ry="30" fill="#d1d5db" stroke="#333" strokeWidth="3" />
              <ellipse cx="130" cy="90" rx="35" ry="30" fill="#d1d5db" stroke="#333" strokeWidth="3" />
              {/* Rain drops */}
              <path d="M 80 120 L 75 140" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" />
              <path d="M 100 125 L 95 145" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" />
              <path d="M 120 120 L 115 140" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" />
            </svg>
              
            <h1 style={{
              fontSize: '3.5rem',
              fontFamily: 'Permanent Marker, cursive',
              color: '#333',
              marginTop: '5rem',
              marginBottom: '1rem',
              textShadow: '4px 4px 0px #d1d5db',
              letterSpacing: '0.05em'
            }}>

              
              OH NO...
            </h1>

            {/* Image Placeholder */}
              <div style={{
                width: '150px',
                height: '150px',
                margin: '0 auto 1rem',
                border: '2px dashed #ffc0cb',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#fff5f7',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <img src="public/img/dog.jpg" alt="Pretty Eyes" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>

            <p style={{
              fontSize: '1.875rem',
              fontFamily: 'Caveat, cursive',
              fontWeight: 'bold',
              color: '#333',
              marginBottom: '2rem'
            }}>
              You really said no...
            </p>

            {/* Sad meme text box */}
            <div style={{ position: 'relative', width: '90%', maxWidth: '450px', height: 'auto', margin: '0 auto 2rem', padding: '1.5rem' }}>
              <svg width="100%" height="100%" viewBox="0 0 450 180" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0 }}>
                <path
                  d="M 12 12 L 438 12 L 442 16 L 442 164 L 438 168 L 12 168 L 8 164 L 8 16 Z"
                  fill="#fef3c7"
                  stroke="#333"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
              <div style={{
                position: 'relative',
                padding: '1rem',
                zIndex: 1
              }}>
                <p style={{
                  fontSize: '1.5rem',
                  fontFamily: 'Caveat, cursive',
                  fontWeight: 'bold',
                  color: '#333',
                  marginBottom: '0.5rem'
                }}>
                  "I can't believe you've done this"
                </p>
                <p style={{
                  fontSize: '1.125rem',
                  fontFamily: 'Caveat, cursive',
                  color: '#666',
                  marginBottom: '1rem'
                }}>
                  - Me, heartbroken 2025
                </p>
                <div style={{ fontSize: '2.5rem', marginTop: '1rem' }}>
                  🥺👉👈
                </div>
              </div>
            </div>

            {/* Try again button */}
            <button
              onClick={handleTryAgain}
              style={{
                cursor: 'pointer',
                background: 'none',
                border: 'none',
                padding: 0,
                animation: 'pulse 2s ease-in-out infinite'
              }}
            >
              <div style={{ width: '220px', height: '70px', position: 'relative', margin: '0 auto' }}>
                <svg width="100%" height="100%" viewBox="0 0 220 70" preserveAspectRatio="none">
                  <path
                    d="M 8 8 L 12 12 L 208 12 L 212 8 L 212 58 L 208 62 L 12 62 L 8 58 Z"
                    fill="#fbbf24"
                    stroke="#333"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.25rem',
                  fontFamily: 'Caveat, cursive',
                  fontWeight: 'bold',
                  color: '#333',
                  pointerEvents: 'none'
                }}>
                  Decide Again 🙏
                </span>
              </div>
            </button>

            <p style={{
              fontSize: '1rem',
              fontFamily: 'Caveat, cursive',
              color: '#999',
              marginTop: '2rem'
            }}>
              (I promise the buttons will behave this time...)
            </p>
          </div>
        </div>
      )}

      {/* Success Stage - Letter Carousel */}
      {stage === 'success' && (
        <div style={{ position: 'relative', animation: 'fadeInBounce 0.6s ease-out', width: '100%', maxWidth: '1000px' }}>
          {/* Starburst background */}
          <svg width="800" height="800" style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
            zIndex: -10
          }}>
            {[...Array(16)].map((_, i) => {
              const angle = (i * 22.5 * Math.PI) / 180;
              const x1 = 50;
              const y1 = 50;
              const x2 = 50 + Math.cos(angle) * 60;
              const y2 = 50 + Math.sin(angle) * 60;
              return (
                <line
                  key={i}
                  x1={`${x1}%`}
                  y1={`${y1}%`}
                  x2={`${x2}%`}
                  y2={`${y2}%`}
                  stroke="#ffc0cb"
                  strokeWidth="4"
                  opacity="0.3"
                />
              );
            })}
          </svg>

          {/* Letter Carousel Container */}
          <div style={{
            position: 'relative',
            width: '90vw',
            maxWidth: '900px',
            minHeight: '600px',
            backgroundColor: 'white',
            border: '3px solid #333',
            borderRadius: '12px',
            padding: '2rem',
            boxShadow: '8px 8px 0 rgba(0,0,0,0.15)',
            transform: 'rotate(0.5deg)'
          }}>
            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <svg width="150" height="75" style={{ margin: '0 auto' }}>
                <path
                  d="M 75 15 L 82 37 L 105 34 L 86 52 L 112 63 L 86 67 L 94 90 L 75 71 L 56 90 L 64 67 L 38 63 L 64 52 L 45 34 L 68 37 Z"
                  fill="#fde047"
                  stroke="#333"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
              </svg>
              
              <h1 style={{
                fontSize: '2.5rem',
                fontFamily: 'Permanent Marker, cursive',
                color: '#333',
                marginTop: '-0.5rem',
                marginBottom: '0.5rem',
                textShadow: '3px 3px 0px #4ade80'
              }}>
                YOU SAID YES! 💕
              </h1>
              
              <p style={{
                fontSize: '1.125rem',
                fontFamily: 'Caveat, cursive',
                color: '#666',
                marginBottom: '0.75rem'
              }}>
                Here's what I want to tell you...
              </p>

              {/* Letter counter */}
              <div style={{
                display: 'inline-block',
                padding: '0.5rem 1rem',
                backgroundColor: '#fef3c7',
                border: '2px solid #333',
                borderRadius: '15px',
                fontFamily: 'Caveat, cursive',
                fontSize: '1rem',
                fontWeight: 'bold'
              }}>
                Letter {currentLetterIndex + 1} of {letters.length}
              </div>
            </div>

            {/* TWO COLUMN LAYOUT */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '2rem',
              marginBottom: '2rem'
            }}>
              {/* LEFT COLUMN - Image */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center'
              }}>
                {letters[currentLetterIndex].image ? (
                  <div style={{
                    width: '100%',
                    maxWidth: '350px',
                    height: '350px',
                    border: '3px solid #333',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    backgroundColor: '#f0f0f0',
                    boxShadow: '4px 4px 0 rgba(0,0,0,0.1)'
                  }}>
                    <img 
                      src={letters[currentLetterIndex].image} 
                      alt="Letter memory"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                  </div>
                ) : (
                  <div style={{
                    width: '100%',
                    maxWidth: '350px',
                    height: '350px',
                    border: '3px dashed #ffc0cb',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#fff5f7',
                    boxShadow: '4px 4px 0 rgba(0,0,0,0.05)'
                  }}>
                    <div style={{ textAlign: 'center', color: '#ff69b4', fontFamily: 'Caveat, cursive' }}>
                      <div style={{ fontSize: '4rem', marginBottom: '0.5rem' }}>📷</div>
                      <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Add your photo here</div>
                      <div style={{ fontSize: '0.875rem', marginTop: '0.5rem', color: '#999' }}>
                        (Replace in letters array)
                      </div>
                    </div>
                  </div>
                )}

                {/* Decorative hearts under image */}
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'center', 
                  gap: '0.75rem', 
                  marginTop: '1rem',
                  fontSize: '1.5rem'
                }}>
                  💕 ❤️ 💗
                </div>
              </div>

              {/* RIGHT COLUMN - Letter Content */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                padding: '1.5rem',
                backgroundColor: '#fffef9',
                border: '2px solid #333',
                borderRadius: '8px',
                boxShadow: '3px 3px 0 rgba(0,0,0,0.1)'
              }}>
                {/* Letter Title */}
                <h2 style={{
                  fontSize: '2rem',
                  fontFamily: 'Permanent Marker, cursive',
                  color: '#333',
                  textAlign: 'center',
                  marginBottom: '1.5rem',
                  textShadow: '2px 2px 0px #ffc0cb'
                }}>
                  {letters[currentLetterIndex].title}
                </h2>

                {/* Letter Content - Scrollable if long */}
                <div style={{
                  fontSize: '1.25rem',
                  fontFamily: 'Caveat, cursive',
                  color: '#333',
                  lineHeight: '1.7',
                  textAlign: 'left',
                  padding: '0.5rem',
                  minHeight: '200px',
                  maxHeight: '300px',
                  overflowY: 'auto'
                }}>
                  {letters[currentLetterIndex].content}
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: '1.5rem',
              padding: '0 1rem'
            }}>
              {/* Previous Button */}
              <button
                onClick={prevLetter}
                style={{
                  cursor: 'pointer',
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  opacity: letters.length > 1 ? 1 : 0.3,
                  pointerEvents: letters.length > 1 ? 'auto' : 'none'
                }}
              >
                <div style={{ width: '110px', height: '50px', position: 'relative' }}>
                  <svg width="100%" height="100%" viewBox="0 0 110 50" preserveAspectRatio="none">
                    <path
                      d="M 5 5 L 8 8 L 102 8 L 105 5 L 105 42 L 102 45 L 8 45 L 5 42 Z"
                      fill="#fbbf24"
                      stroke="#333"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.1rem',
                    fontFamily: 'Caveat, cursive',
                    fontWeight: 'bold',
                    color: '#333',
                    pointerEvents: 'none'
                  }}>
                    ← Previous
                  </span>
                </div>
              </button>

              {/* Dots indicator */}
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {letters.map((_, index) => (
                  <div
                    key={index}
                    style={{
                      width: index === currentLetterIndex ? '28px' : '12px',
                      height: '12px',
                      borderRadius: '6px',
                      backgroundColor: index === currentLetterIndex ? '#ff69b4' : '#ffc0cb',
                      border: '2px solid #333',
                      transition: 'all 0.3s ease'
                    }}
                  />
                ))}
              </div>

              {/* Next Button */}
              <button
                onClick={nextLetter}
                style={{
                  cursor: 'pointer',
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  opacity: letters.length > 1 ? 1 : 0.3,
                  pointerEvents: letters.length > 1 ? 'auto' : 'none'
                }}
              >
                <div style={{ width: '110px', height: '50px', position: 'relative' }}>
                  <svg width="100%" height="100%" viewBox="0 0 110 50" preserveAspectRatio="none">
                    <path
                      d="M 5 5 L 8 8 L 102 8 L 105 5 L 105 42 L 102 45 L 8 45 L 5 42 Z"
                      fill="#4ade80"
                      stroke="#333"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.1rem',
                    fontFamily: 'Caveat, cursive',
                    fontWeight: 'bold',
                    color: '#333',
                    pointerEvents: 'none'
                  }}>
                    Next →
                  </span>
                </div>
              </button>
            </div>

            {/* Footer message */}
            <div style={{
              textAlign: 'center',
              marginTop: '1.5rem',
              padding: '1rem',
              backgroundColor: '#fef3c7',
              border: '2px solid #333',
              borderRadius: '8px'
            }}>
              <p style={{
                fontSize: '1.125rem',
                fontFamily: 'Caveat, cursive',
                fontWeight: 'bold',
                color: '#333',
                margin: 0
              }}>
                Can't wait to celebrate Valentine's Day with you! 💝
              </p>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;500;600;700&family=Patrick+Hand&family=Permanent+Marker&display=swap');

        @keyframes wiggle {
          0%, 100% { transform: rotate(-2deg); }
          50% { transform: rotate(2deg); }
        }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        @keyframes fadeInBounce {
          0% { opacity: 0; transform: scale(0.5) rotate(0deg); }
          60% { opacity: 1; transform: scale(1.05) rotate(3deg); }
          100% { opacity: 1; transform: scale(1) rotate(0deg); }
        }

        @keyframes spin-slow {
          from { transform: translateX(-50%) rotate(0deg); }
          to { transform: translateX(-50%) rotate(360deg); }
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        button:hover {
          filter: brightness(1.05);
        }
      `}</style>
    </div>
  );
}