import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../animations.css';

const Hersection = () => {
  return (
    <div className="container-fluid p-0">
      <div className="row g-0">
        
        {/* LEFT SIDEBAR - Categories (2 Columns) */}
        <div className="col-lg-2 d-none d-lg-block" style={{ backgroundColor: '#f5f5f5', minHeight: '500px', padding: '20px' }}>
          <div className="list-group list-group-flush">
            <a href="#" className="list-group-item list-group-item-action border-0 py-3 bg-transparent">
              <i className="bi bi-box me-2"></i> Nicobs
            </a>
            <a href="#" className="list-group-item list-group-item-action border-0 py-3 bg-transparent">
              <i className="bi bi-phone me-2"></i> Sleeves
            </a>
            <a href="#" className="list-group-item list-group-item-action border-0 py-3 bg-transparent">
              <i className="bi bi-heart me-2"></i> Socks
            </a>
            <a href="#" className="list-group-item list-group-item-action border-0 py-3 bg-transparent">
              <i className="bi bi-house me-2"></i> Hijab Materials
            </a>
            <a href="#" className="list-group-item list-group-item-action border-0 py-3 bg-transparent">
              <i className="bi bi-cpu me-2"></i> Materials
            </a>
            <a href="#" className="list-group-item list-group-item-action border-0 py-3 bg-transparent">
              <i className="bi bi-bag me-2"></i> Wrist Watches
            </a>
            <a href="#" className="list-group-item list-group-item-action border-0 py-3 bg-transparent">
              <i className="bi bi-shop me-2"></i> Glasses
            </a>
            <a href="#" className="list-group-item list-group-item-action border-0 py-3 bg-transparent">
              <i className="bi bi-laptop me-2"></i> Gloves
            </a>
            <a href="#" className="list-group-item list-group-item-action border-0 py-3 bg-transparent">
              <i className="bi bi-three-dots me-2"></i> And more
            </a>
          </div>
        </div>

        {/* MAIN HERO SECTION (7 Columns) */}
        <div className="col-lg-7 col-md-12">
          <div style={{
            background: 'linear-gradient(135deg, #faa83d 0%, #ff9207 100%)',
            minHeight: '550px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'flex-start',
            padding: '40px',
            color: 'white',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {/* Background Floating Text */}
            <div style={{ 
              position: 'absolute', 
              top: 0, 
              right: -50, 
              fontSize: '200px', 
              opacity: 0.1, 
              fontWeight: 'bold', 
              animation: 'float 8s ease-in-out infinite',
              pointerEvents: 'none'
            }}>
              14
            </div>

            {/* Content */}
            <h1 className="hero-title" style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '10px', zIndex: 1 }}>
              Modesty Meets Modern Style
            </h1>

            <p className="hero-subtitle w-75" style={{ fontSize: '22px', marginBottom: '25px', lineHeight: '1.2', zIndex: 1 }}>
              Discover quality clothes, sleeves, niqobs, and materials designed for comfort, confidence, and everyday elegance.
            </p>

            <button className="btn btn-lg px-5 py-3" style={{ backgroundColor: '#000', color: '#fff', fontWeight: 'bold', borderRadius: '4px', zIndex: 1 }}>
              SHOP NOW
            </button>

            {/* Footer info inside Hero */}
            <div style={{ position: 'absolute', bottom: '20px', left: '40px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ display: 'flex', gap: '8px' }}>
                <span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#fff' }}></span>
                <span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#000', opacity: 0.5 }}></span>
                <span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#fff', opacity: 0.5 }}></span>
              </div>
              <small className="ms-3">0700-600-0000, 0201888...</small>
            </div>
          </div>
        </div>

        {/* RIGHT SIDEBAR (3 Columns) */}
        <div className="col-lg-3 col-md-12 d-lg-flex flex-column gap-2 px-lg-3 px-sm-2" style={{ minHeight: '500px' }}>
          
          {/* Sell on Abrafz */}
          <div className='my-3' style={{
            background: 'linear-gradient(135deg, #ff9800 0%, #ff6b35 100%)',
            borderRadius: '8px',
            padding: '20px',
            textAlign: 'center',
            color: 'white',
            fontWeight: 'bold',
            fontSize: '22px',
            flexGrow: 1, // Stretches to fill vertical height
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}>
            <h6 style={{ color: '#333', fontWeight: '600', marginBottom: '0' }}>
              <span className="me-2">🏪</span> Sell on Abrafz
            </h6>
          </div>

          {/* Send Your Packages */}
          <div  className='my-3' style={{
            background: 'linear-gradient(135deg, #ff9800 0%, #ff6b35 100%)',
            borderRadius: '8px',
            padding: '20px',
            textAlign: 'center',
            color: 'white',
            fontWeight: 'bold',
            fontSize: '22px',
            flexGrow: 1, // Stretches to fill vertical height
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}>
            <h6  className='my-3' style={{ color: '#333', fontWeight: '600', marginBottom: '0' }}>
              <span className="me-2">🚚</span> Send Your Packages
            </h6>
          </div>

          {/* Abrafz Force */}
          <div style={{
            background: 'linear-gradient(135deg, #ff9800 0%, #ff6b35 100%)',
            borderRadius: '8px',
            padding: '20px',
            textAlign: 'center',
            color: 'white',
            fontWeight: 'bold',
            fontSize: '22px',
            flexGrow: 1, // Stretches to fill vertical height
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}>
            ABRAFZ FORCE
          </div>

        </div>

      </div>
    </div>
  );
}

export default Hersection;