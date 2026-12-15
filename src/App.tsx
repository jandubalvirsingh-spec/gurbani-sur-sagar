
import { useState } from 'react'
import './App.css'

function App() {
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState('Home')

  const features = [
    { icon: '📖', title: 'ਗੁਰਬਾਣੀ ਪਾਠ', desc: 'ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ' },
    { icon: '🙏', title: 'ਨਿਤਨੇਮ ਬਾਣੀਆਂ', desc: 'ਰੋਜ਼ਾਨਾ ਦੀਆਂ ਬਾਣੀਆਂ' },
    { icon: '🎵', title: 'ਰਾਗ ਅਨੁਸਾਰ', desc: 'ਗੁਰਬਾਣੀ ਦੇ 31 ਰਾਗ' },
    { icon: '🔍', title: 'ਗੁਰਬਾਣੀ ਖੋਜ', desc: 'ਸ਼ਬਦ ਅਤੇ ਪੰਕਤੀ ਖੋਜੋ' },
    { icon: '🌍', title: 'ਅਨੁਵਾਦ', desc: 'ਪੰਜਾਬੀ ਅਤੇ English ਅਰਥ' },
    { icon: '🎧', title: 'ਗੁਰਬਾਣੀ ਆਡੀਓ', desc: 'ਸੁਣੋ ਅਤੇ ਸਿੱਖੋ' },
  ]

  const filtered = features.filter(item =>
    (item.title + item.desc).toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div style={{
      minHeight: '100vh',
      background: '#f8f6ef',
      color: '#24372d',
      fontFamily: 'sans-serif'
    }}>
      <header style={{
        background: '#173b2c',
        color: 'white',
        padding: '22px 6%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px'
      }}>
        <div>
          <div style={{fontSize: 30, color: '#e8c879'}}>ੴ</div>
          <h2 style={{margin: 0}}>Gurbani Sur Sagar</h2>
          <small>ਗੁਰਬਾਣੀ ਪੜ੍ਹੋ • ਸਮਝੋ • ਸੁਣੋ</small>
        </div>
        <button onClick={() => setSelected('Home')}
          style={{padding: '11px 22px', borderRadius: 20,
          border: '1px solid #e8c879', background: 'transparent',
          color: 'white', cursor: 'pointer'}}>
          ਮੁੱਖ ਪੰਨਾ
        </button>
      </header>

      <main style={{maxWidth: 1100, margin: 'auto', padding: '35px 18px'}}>
        <section style={{
          background: 'linear-gradient(135deg,#173b2c,#315d43)',
          color: 'white',
          textAlign: 'center',
          padding: '48px 18px',
          borderRadius: 18
        }}>
          <div style={{fontSize: 55, color: '#e8c879'}}>ੴ</div>
          <h1 style={{fontSize: 32}}>ਗੁਰਬਾਣੀ ਸੁਰ ਸਾਗਰ</h1>
          <h3 style={{fontWeight: 400}}>ਗੁਰਬਾਣੀ ਨਾਲ ਜੁੜੋ, ਗੁਰਬਾਣੀ ਨੂੰ ਸਮਝੋ</h3>
          <p style={{color: '#e8e5d8'}}>
            ਗੁਰਬਾਣੀ ਦੇ ਅਧਿਐਨ ਅਤੇ ਵਿਚਾਰ ਲਈ ਇੱਕ ਸਾਂਝਾ ਮੰਚ
          </p>
        </section>

        <section style={{textAlign: 'center', margin: '35px 0'}}>
          <h2>ਗੁਰਬਾਣੀ ਖੋਜੋ</h2>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="ਗੁਰਬਾਣੀ ਜਾਂ ਬਾਣੀ ਦਾ ਨਾਮ ਲਿਖੋ..."
            style={{
              width: '90%',
              maxWidth: 550,
              padding: 15,
              borderRadius: 10,
              border: '1px solid #b8c4b8',
              fontSize: 16
            }}
          />
        </section>

        <h2 style={{textAlign: 'center'}}>ਸਾਡੀਆਂ ਸੇਵਾਵਾਂ</h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
          gap: 18,
          marginTop: 22
        }}>
          {filtered.map((item, index) => (
            <button key={index}
              onClick={() => setSelected(item.title)}
              style={{
                background: 'white',
                border: selected === item.title
                  ? '2px solid #b18b42' : '1px solid #e5dfd0',
                borderRadius: 14,
                padding: 25,
                textAlign: 'center',
                cursor: 'pointer',
                color: '#24372d'
              }}>
              <div style={{fontSize: 35}}>{item.icon}</div>
              <h3>{item.title}</h3>
              <p style={{color: '#657568'}}>{item.desc}</p>
            </button>
          ))}
        </div>

        {filtered.length === 0 && (
          <p style={{textAlign: 'center'}}>ਕੋਈ ਨਤੀਜਾ ਨਹੀਂ ਮਿਲਿਆ।</p>
        )}

        {selected !== 'Home' && (
          <div style={{
            marginTop: 25, padding: 20,
            background: '#eee8d8', borderRadius: 12,
            textAlign: 'center'
          }}>
            <h3>{selected}</h3>
            <p>ਇਸ ਸੇਵਾ ਦੀ ਸਮੱਗਰੀ ਜਲਦੀ ਜੋੜੀ ਜਾਵੇਗੀ।</p>
          </div>
        )}

        <section style={{
          marginTop: 40,
          background: '#eee8d8',
          borderRadius: 14,
          padding: 25,
          textAlign: 'center'
        }}>
          <h2>ਰੋਜ਼ਾਨਾ ਹੁਕਮਨਾਮਾ</h2>
          <p>ਇੱਥੇ ਪ੍ਰਮਾਣਿਤ ਰੋਜ਼ਾਨਾ ਹੁਕਮਨਾਮਾ ਅਤੇ ਉਸ ਦੇ ਅਰਥ ਉਪਲਬਧ ਹੋਣਗੇ।</p>
        </section>
      </main>

      <footer style={{
        background: '#173b2c',
        color: 'white',
        textAlign: 'center',
        padding: 25
      }}>
        <div style={{fontSize: 28, color: '#e8c879'}}>ੴ</div>
        <h3>Gurbani Sur Sagar</h3>
        <p>ਸਾਰੀ ਸੰਗਤ ਲਈ ਗੁਰਬਾਣੀ ਦੀ ਸੇਵਾ</p>
        <small>© Gurbani Sur Sagar</small>
      </footer>
    </div>
  )
}

export default App
