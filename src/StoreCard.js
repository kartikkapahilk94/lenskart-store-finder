function StoreCard({ store }) {
  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '24px',
      boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
      borderTop: `4px solid ${store.open ? '#64AF44' : '#e74c3c'}`,
      transition: 'transform 0.15s ease',
    }}
      onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
      onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
        <h3 style={{ color: '#053A66', margin: 0, fontSize: '16px', fontWeight: '600' }}>{store.name}</h3>
        <span style={{
          fontSize: '11px',
          fontWeight: '700',
          padding: '4px 10px',
          borderRadius: '20px',
          backgroundColor: store.open ? '#e8f8e8' : '#fde8e8',
          color: store.open ? '#2d7a2d' : '#c0392b'
        }}>
          {store.open ? 'OPEN' : 'CLOSED'}
        </span>
      </div>
      <p style={{ color: '#666', margin: '6px 0', fontSize: '14px' }}>📍 {store.address}</p>
      <p style={{ color: '#666', margin: '6px 0', fontSize: '14px' }}>🕐 {store.hours}</p>
      <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #f0f0f0' }}>
        <button style={{
          backgroundColor: '#053A66',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          padding: '8px 16px',
          fontSize: '13px',
          cursor: 'pointer',
          marginRight: '8px'
        }}>
          Get Directions
        </button>
        <button style={{
          backgroundColor: 'white',
          color: '#053A66',
          border: '1px solid #053A66',
          borderRadius: '6px',
          padding: '8px 16px',
          fontSize: '13px',
          cursor: 'pointer'
        }}>
          Book Eye Test
        </button>
      </div>
    </div>
  );
}

export default StoreCard;