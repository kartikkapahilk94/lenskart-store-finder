import { useState } from 'react';
import SearchBar from './SearchBar';
import StoreCard from './StoreCard';

const ALL_STORES = [
  { id: 1, name: 'Lenskart — Bandra West',    city: 'mumbai',    address: 'Shop 12, Linking Road, Bandra West', hours: '10:00 AM – 9:00 PM',  open: true },
  { id: 2, name: 'Lenskart — Andheri East',    city: 'mumbai',    address: 'InOrbit Mall, Andheri East',         hours: '11:00 AM – 10:00 PM', open: true },
  { id: 3, name: 'Lenskart — Connaught Place', city: 'delhi',     address: '14, Connaught Place, New Delhi',     hours: '10:00 AM – 9:00 PM',  open: true },
  { id: 4, name: 'Lenskart — Lajpat Nagar',   city: 'delhi',     address: 'Central Market, Lajpat Nagar',       hours: '11:00 AM – 9:00 PM',  open: false },
  { id: 5, name: 'Lenskart — MG Road',         city: 'bangalore', address: 'MG Road, Bengaluru',                hours: '10:00 AM – 10:00 PM', open: true },
  { id: 6, name: 'Lenskart — Koramangala',     city: 'bangalore', address: '80 Feet Road, Koramangala',         hours: '10:00 AM – 9:30 PM',  open: true },
  { id: 7, name: 'Lenskart — Anna Nagar',      city: 'chennai',   address: '2nd Avenue, Anna Nagar',            hours: '10:00 AM – 9:00 PM',  open: true },
  { id: 8, name: 'Lenskart — Phoenix Marketcity', city: 'chennai', address: 'Phoenix Marketcity, Velachery',   hours: '11:00 AM – 10:00 PM', open: false },
];

function App() {
  const [searchText, setSearchText] = useState('');
  const [results, setResults]       = useState([]);
  const [searched, setSearched]     = useState(false);

  function handleSearch() {
    const filtered = ALL_STORES.filter(store =>
      store.city.includes(searchText.toLowerCase())
    );
    setResults(filtered);
    setSearched(true);
  }

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", minHeight: '100vh', backgroundColor: '#f0f4f8' }}>

      {/* Navbar */}
      <div style={{
        backgroundColor: '#053A66',
        padding: '0 40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '64px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '32px', height: '32px',
            backgroundColor: '#72C7C0',
            borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '16px'
          }}>👓</div>
          <span style={{ color: 'white', fontSize: '20px', fontWeight: '700', letterSpacing: '-0.5px' }}>lenskart</span>
        </div>
        <span style={{ color: '#72C7C0', fontSize: '14px' }}>Store Finder</span>
      </div>

      {/* Hero */}
      <div style={{
        backgroundColor: '#053A66',
        padding: '48px 40px',
        textAlign: 'center',
        borderBottom: '4px solid #72C7C0'
      }}>
        <h2 style={{ color: 'white', fontSize: '28px', margin: '0 0 8px', fontWeight: '700' }}>
          Find a Lenskart Store Near You
        </h2>
        <p style={{ color: '#72C7C0', fontSize: '15px', margin: '0 0 28px' }}>
          2000+ stores across India — search by city to get started
        </p>
        <SearchBar
          searchText={searchText}
          setSearchText={setSearchText}
          onSearch={handleSearch}
        />
      </div>

      {/* Results */}
      <div style={{ padding: '40px', maxWidth: '900px', margin: '0 auto' }}>
        {!searched && (
          <div style={{ textAlign: 'center', padding: '60px 0', color: '#888' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
            <p style={{ fontSize: '16px' }}>Search a city above to find stores</p>
            <p style={{ fontSize: '13px', color: '#aaa' }}>Try: Mumbai, Delhi, Bangalore, Chennai</p>
          </div>
        )}

        {searched && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
              <h2 style={{ color: '#053A66', margin: 0, fontSize: '18px' }}>
                {results.length} store{results.length !== 1 ? 's' : ''} found
                {searchText && <span style={{ color: '#72C7C0' }}> in {searchText}</span>}
              </h2>
              {results.length > 0 && (
                <span style={{ fontSize: '13px', color: '#888' }}>
                  {results.filter(s => s.open).length} open now
                </span>
              )}
            </div>

            {results.length === 0 && (
              <div style={{ textAlign: 'center', padding: '60px', backgroundColor: 'white', borderRadius: '12px' }}>
                <div style={{ fontSize: '40px', marginBottom: '12px' }}>😕</div>
                <p style={{ color: '#555' }}>No stores found in that city.</p>
                <p style={{ color: '#aaa', fontSize: '13px' }}>Try Mumbai, Delhi, Bangalore or Chennai</p>
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: '16px' }}>
              {results.map(store => (
                <StoreCard key={store.id} store={store} />
              ))}
            </div>
          </div>
        )}
      </div>

    </div>
  );
}

export default App;