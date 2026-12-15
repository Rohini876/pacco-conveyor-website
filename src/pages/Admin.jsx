import { useState, useEffect } from 'react'
import { collection, query, orderBy, onSnapshot, deleteDoc, doc, updateDoc } from 'firebase/firestore'
import { db } from '../firebase'
import Header from '../components/Header'

function Admin() {
  const [loggedIn, setLoggedIn] = useState(false)
  const [password, setPassword] = useState('')
  const [enquiries, setEnquiries] = useState([])

  useEffect(() => {
    if (!loggedIn) return
    const q = query(collection(db, 'enquiries'), orderBy('createdAt', 'desc'))
    const unsub = onSnapshot(q, (snapshot) => {
      setEnquiries(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })))
    })
    return () => unsub()
  }, [loggedIn])

  const handleLogin = (e) => {
    e.preventDefault()
    if (password === 'pacco2026') setLoggedIn(true)
    else alert('Incorrect Password!')
  }

  const toggleStatus = async (id, current) => {
    await updateDoc(doc(db, 'enquiries', id), {
      status: current === 'New' ? 'Contacted' : 'New'
    })
  }

  const handleDelete = async (id) => {
    if (window.confirm('Delete this enquiry?')) {
      await deleteDoc(doc(db, 'enquiries', id))
    }
  }

  return (
    <>
      <Header />
      <main style={{ maxWidth: '1100px', margin: '50px auto', padding: '0 6%', minHeight: '60vh' }}>
        {!loggedIn ? (
          <form onSubmit={handleLogin} style={{ maxWidth: '400px', margin: '60px auto', background: '#fff', padding: '35px', borderRadius: '8px', border: '1px solid #dfd9ce' }}>
            <h2 style={{ marginBottom: '16px' }}>PACCO Admin Login</h2>
            <input
              type="password"
              placeholder="Enter Admin Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: '100%', padding: '12px', marginBottom: '16px', borderRadius: '5px', border: '1px solid #ccc' }}
              required
            />
            <button type="submit" style={{ width: '100%', padding: '12px', background: '#b66a32', color: '#fff', border: 'none', borderRadius: '5px', fontWeight: '600', cursor: 'pointer' }}>
              Login to Dashboard
            </button>
          </form>
        ) : (
          <div>
            <h1 style={{ marginBottom: '20px' }}>Customer Enquiries ({enquiries.length})</h1>
            {enquiries.length === 0 ? (
              <p>No enquiries received yet.</p>
            ) : (
              <div style={{ display: 'grid', gap: '16px' }}>
                {enquiries.map((item) => (
                  <div key={item.id} style={{ background: '#fff', padding: '22px', borderRadius: '8px', border: '1px solid #dfd9ce', borderLeft: '4px solid #b66a32' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginBottom: '10px' }}>
                      <h3>{item.name} {item.company && `(${item.company})`}</h3>
                      <span style={{ background: item.status === 'New' ? '#fdecea' : '#e7f6ec', color: item.status === 'New' ? '#a6261c' : '#1e6b38', padding: '4px 12px', borderRadius: '20px', fontSize: '13px', fontWeight: '700' }}>
                        {item.status}
                      </span>
                    </div>
                    <p><strong>Product:</strong> {item.product} | <strong>Type:</strong> {item.customerType}</p>
                    <p><strong>Phone:</strong> {item.phone} | <strong>Email:</strong> {item.email || 'N/A'}</p>
                    <p style={{ margin: '10px 0', color: '#444' }}><strong>Details:</strong> {item.message}</p>
                    <div style={{ display: 'flex', gap: '10px', marginTop: '12px' }}>
                      <button onClick={() => toggleStatus(item.id, item.status)} style={{ padding: '7px 14px', background: '#292929', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                        Mark as {item.status === 'New' ? 'Contacted' : 'New'}
                      </button>
                      <button onClick={() => handleDelete(item.id)} style={{ padding: '7px 14px', background: '#c0392b', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </>
  )
}

export default Admin
