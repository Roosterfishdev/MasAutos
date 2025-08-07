import { useLocation } from 'wouter';

export default function NotFound() {
  const [, navigate] = useLocation();

  const handleGoHome = () => {
    navigate('/');
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        padding: '20px',
        textAlign: 'center',
        backgroundColor: '#f9fafb',
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif'
      }}
    >
      {/* Red emoji */}
      <div
        style={{
          fontSize: '4rem',
          marginBottom: '2rem'
        }}
      >
        ❗
      </div>

      {/* Headline */}
      <h1
        style={{
          fontSize: '2.5rem',
          fontWeight: 'bold',
          color: '#111827',
          marginBottom: '1rem',
          margin: '0 0 1rem 0'
        }}
      >
        404 - Page Not Found
      </h1>

      {/* Subtext */}
      <p
        style={{
          fontSize: '1.125rem',
          color: '#6b7280',
          marginBottom: '2rem',
          maxWidth: '400px',
          lineHeight: '1.6'
        }}
      >
        The page you're looking for doesn't exist.
      </p>

      {/* Go back home button */}
      <button
        onClick={handleGoHome}
        style={{
          backgroundColor: '#FF6107',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          padding: '12px 24px',
          fontSize: '1rem',
          fontWeight: '600',
          cursor: 'pointer',
          transition: 'background-color 0.2s ease',
          boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#E55A06';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#FF6107';
        }}
      >
        Go back home
      </button>
    </div>
  );
}
