import React, { useState, useRef } from 'react'

export default function App(){
  const [page, setPage] = useState(1)
  const [candleLit, setCandleLit] = useState(false)
  const [musicOn, setMusicOn] = useState(false)
  const audioRef = useRef(null)

  const playMusic = () => {
    try{
      if(audioRef.current){
        audioRef.current.play()
        setMusicOn(true)
      }
    }catch(e){}
  }

  const handleGo = () => {
    setPage(2)
    // start music when user interacts
    playMusic()
  }

  const toggleCandle = () => {
    setCandleLit(s=>!s)
    // small interaction to ensure audio plays on modern browsers
    playMusic()
  }

  return (
    <div className="app" role="application" aria-label="Birthday surprise for Raj">
      <header className="header">
        <div>
          <div className="title">A Special Birthday for Raj 💖</div>
          <div className="small">Made with love — Bakkiya & Magizh</div>
        </div>
        <div className="small">Page {page}/5</div>
      </header>

      <main>
        {page===1 && (
          <section className="card">
            <h2 style={{margin:'0 0 8px 0'}}>Happy Birthday to the most wonderful husband and dad! 💕</h2>
            <p style={{margin:'0 0 12px 0',color:'#444'}}>Tap ‘Go’ to start your surprise 🎁</p>

            <div className="row" style={{gap:12}}>
              <button className="big-btn" onClick={handleGo}>Go 🎉</button>
              <button className="link-btn" onClick={()=>setPage(5)}>Jump to Surprise</button>
            </div>
          </section>
        )}

        {page===2 && (
          <section className="card center" style={{flexDirection:'column',gap:12}}>
            <div style={{width:'100%',textAlign:'center'}}>
              <div style={{fontWeight:700,marginBottom:6}}>Your Cake — gym + travel theme</div>
              <div style={{fontSize:13,color:'#555',marginBottom:8}}>Dumbbells, a tiny plane & a travel tag — made for Raj!</div>
            </div>

            <div style={{display:'flex',alignItems:'center',gap:12}}>
              <div style={{width:220,height:120,position:'relative',borderRadius:12,background:'linear-gradient(180deg,#fff,#ffeef0)',boxShadow:'0 6px 14px rgba(0,0,0,0.05)'}}>
                {/* simple SVG cake with dumbbells and plane */}
                <svg viewBox="0 0 260 140" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <rect x="20" y="60" rx="12" width="220" height="40" fill="#111827" opacity="0.9"/>
                  <rect x="50" y="44" rx="10" width="160" height="28" fill="#ef4444"/>
                  <rect x="40" y="22" rx="10" width="180" height="24" fill="#f97316"/>
                  <ellipse cx="130" cy="16" rx="60" ry="14" fill="#f59e0b"/>
                  {/* dumbbell shapes */}
                  <rect x="6" y="72" width="20" height="12" rx="6" fill="#111827"/>
                  <rect x="234" y="72" width="20" height="12" rx="6" fill="#111827"/>
                  <path d="M120 8 L136 0 L132 10 Z" fill="#0ea5e9"/>
                  {/* plane */}
                  <path d="M190 28 L210 22 L208 26 L220 26 L208 30 L210 34 L190 28 Z" fill="#0ea5e9"/>
                </svg>

                <div style={{position:'absolute',left:'50%',transform:'translateX(-50%)',top:-10}}>
                  <div className="candle" role="button" onClick={toggleCandle} title="Light the candle">
                    {candleLit ? <div className="flame">🔥</div> : <div style={{width:8,height:8,background:'#f3f4f6',borderRadius:4}}></div>}
                  </div>
                </div>
              </div>
            </div>

            <div style={{display:'flex',gap:10}}>
              <button className="big-btn" onClick={toggleCandle}>{candleLit ? 'Extinguish' : 'Light the candle'}</button>
              <button className="link-btn" onClick={()=>setPage(3)}>Next</button>
            </div>

            <div style={{marginTop:8}}>
              {candleLit ? (
                <div style={{padding:8,borderRadius:8,background:'#fff4f6',fontWeight:600,textAlign:'center'}}>
                  Happy Birthday our source of happiness 😊😊🎁🎁🎁😚😚😚🥳🥳🥳💐💐💐
                </div>
              ) : (
                <div style={{color:'#666',fontSize:13}}>Press "Light the candle" to reveal your message ✨</div>
              )}
            </div>
          </section>
        )}

        {page===3 && (
          <section className="card">
            <h3 style={{marginTop:0}}>Moments we love</h3>
            <p style={{color:'#555'}}>A tiny gallery of favorite memories — replace these images in <code>/public/photos</code>.</p>
            <div className="gallery">
              <div className="photo-placeholder">Photo 1 (replace)</div>
              <div className="photo-placeholder">Photo 2 (replace)</div>
              <div className="photo-placeholder">Photo 3 (replace)</div>
              <div className="photo-placeholder">Photo 4 (replace)</div>
            </div>

            <div style={{display:'flex',gap:8,marginTop:10}}>
              <button className="link-btn" onClick={()=>setPage(2)}>Back</button>
              <button className="big-btn" onClick={()=>setPage(4)}>Next</button>
            </div>
          </section>
        )}

        {page===4 && (
          <section className="card">
            <h3 style={{marginTop:0}}>From our hearts — voice & video</h3>
            <p style={{color:'#555'}}>You can replace these placeholders with real recordings in <code>/public</code>.</p>

            <div style={{display:'grid',gap:8,marginTop:8}}>
              <div style={{padding:10,background:'#fff7f9',borderRadius:8}}>🎥 Surprise Video — (placeholder)</div>
              <div style={{padding:10,background:'#fffaf0',borderRadius:8}}>🎤 Voice message from Amma — "I love you forever"</div>
              <div style={{padding:10,background:'#f0fff6',borderRadius:8}}>👶 Baby giggles track — "Magizh says Gaa gaa!"</div>
            </div>

            <div style={{display:'flex',gap:8,marginTop:10}}>
              <button className="link-btn" onClick={()=>setPage(3)}>Back</button>
              <button className="big-btn" onClick={()=>setPage(5)}>Next</button>
            </div>
          </section>
        )}

        {page===5 && (
          <section className="card center" style={{flexDirection:'column',gap:12}}>
            <h2 style={{margin:0}}>Surprise! 🎉</h2>
            <p style={{margin:0,color:'#555'}}>Thank you for being our source of happiness — Raj, we adore you!</p>

            <div className="confetti" aria-hidden>
              {/* simple confetti visuals */}
              {[...Array(12)].map((_,i)=>(
                <div key={i} style={{position:'absolute',left:`${i*8}%`,top:`${(i*7)%60}px`,transform:`rotate(${i*30}deg)`}}>
                  <svg width="12" height="18"><rect width="12" height="18" rx="2" fill="#f472b6"/></svg>
                </div>
              ))}
            </div>

            <div style={{display:'flex',gap:8}}>
              <button className="link-btn" onClick={()=>{ setPage(1); setCandleLit(false); if(audioRef.current){audioRef.current.pause(); audioRef.current.currentTime=0;} }}>Restart</button>
              <button className="big-btn" onClick={()=>navigator.share ? navigator.share({title:'Happy Birthday Raj',text:'Open this surprise',url:window.location.href}) : alert('Share this link with Raj ❤️')}>Share</button>
            </div>
          </section>
        )}
      </main>

      <footer className="footer">
        <div className="small">Made with love — Bakkiya & Magizh</div>
        <div>
          <button className="link-btn" onClick={()=>{ setMusicOn(m=>{ if(!m) audioRef.current && audioRef.current.play(); return !m; }) }}>
            {musicOn ? 'Music On' : 'Play Music'}
          </button>
        </div>
      </footer>

      <audio ref={audioRef} src="/background.mp3" loop preload="auto" />
    </div>
  )
}
