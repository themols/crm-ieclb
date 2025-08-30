import { useState, useEffect } from 'react';
import { api } from './api';
import slide1 from './assets/slide1.jpeg';
import slide2 from './assets/slide2.jpeg';
import slide3 from './assets/slide3.jpeg';
import slide4 from './assets/slide4.jpeg';
import slide5 from './assets/slide5.jpeg';
import slide6 from './assets/slide6.jpeg';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [slide1, slide2, slide3, slide4, slide5, slide6];

  useEffect(() => {
    const setRandomInterval = () => {
      const randomTime = Math.floor(Math.random() * 6000) + 5000; // 5-10 segundos
      return setTimeout(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
        setRandomInterval();
      }, randomTime);
    };
    
    const timeout = setRandomInterval();
    return () => clearTimeout(timeout);
  }, [slides.length]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.login(username, password);
    
      localStorage.setItem('token', response.token);
      localStorage.setItem('auth', 'true');
      
      window.location.reload();
    } catch (error) {
      alert('Erro no login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      height: '100vh',
      width: '100vw',
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: '#fff'
    }}>
      {/* Header */}
      <div style={{
        height: '10vh',
        width: '100%',
        backgroundColor: '#007bff'
      }}>
      </div>
      
      {/* Content */}
      <div style={{
        height: '90vh',
        width: '100%',
        display: 'flex'
      }}>
        {/* Login Form */}
        <div style={{
          width: window.innerWidth > 768 ? '30%' : '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}>
        <div style={{
          backgroundColor: '#fff',
          padding: '40px',
          borderRadius: '8px',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
          width: '100%',
          maxWidth: '400px'
        }}>
          <h2 style={{
            textAlign: 'center',
            marginBottom: '30px',
            color: '#333',
            fontSize: '24px'
          }}>
            CRM Sistema
          </h2>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '20px' }}>
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '16px',
                  outline: 'none',
                  transition: 'border-color 0.3s ease'
                }}
                onFocus={(e) => e.target.style.borderColor = '#007bff'}
                onBlur={(e) => e.target.style.borderColor = '#ddd'}
              />
            </div>
            <div style={{ marginBottom: '20px' }}>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '16px',
                  outline: 'none',
                  transition: 'border-color 0.3s ease'
                }}
                onFocus={(e) => e.target.style.borderColor = '#007bff'}
                onBlur={(e) => e.target.style.borderColor = '#ddd'}
              />
            </div>
            <button 
              type="submit" 
              disabled={loading}
              style={{
                width: '100%',
                padding: '12px',
                backgroundColor: loading ? '#6c757d' : '#007bff',
                color: '#fff',
                border: 'none',
                borderRadius: '4px',
                fontSize: '16px',
                cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'background-color 0.3s ease'
              }}
            >
              {loading ? 'Entrando...' : 'Entrar'}
            </button>
          </form>
        </div>
      </div>

      {/* Image Slider */}
      {window.innerWidth > 768 && (
        <div style={{
          width: '70%',
          height: '90vh',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
        <div style={{
          width: '100%',
          height: '100%',
          overflow: 'hidden',
          position: 'relative'
        }}>
          <img
            src={slides[currentSlide]}
            alt={`Slide ${currentSlide + 1}`}
            draggable={false}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'opacity 0.5s ease',
              display: 'block',
              userSelect: 'none'
            }}
          />
        </div>
        </div>
      )}
      </div>
    </div>
  );
}