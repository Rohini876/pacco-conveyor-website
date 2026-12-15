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

  const updateStatus = async (id, newStatus) => {
    await updateDoc(doc(db, 'enquiries', id), { status: newStatus })
  }

  const handleDelete = async (id) => {
    if (window.confirm('Delete this enquiry?')) {
      await deleteDoc(doc(db, 'enquiries', id))
    }
  }

  const getWhatsAppLink = (item) => {
    const cleanPhone = item.phone.replace(/[^0-9]/g, '')
    const phoneWithCode = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone
    const text = encodeURIComponent(
      `Hello ${item.name}, thank you for contacting Conveyor Automation – A Unit of PACCO regarding your enquiry for *${item.product}*. Our engineering team would like to discuss your requirements.`
    )
    return `https://wa.me{phoneWithCode}?text=${text}`
  }

  const getMailLink = (item) => {
    const subject = encodeURIComponent(`Quotation / Enquiry Response: ${item.product} – PACCO Automation`)
    const body = encodeURIComponent(
      `Dear ${item.name},\n\nThank you for reaching out to Conveyor Automation – A Unit of PACCO regarding ${item.product}.\n\nWe have reviewed your details:\n"${item.message}"\n\nPlease let us know a convenient time to discuss specifications and share our quotation.\n\nBest Regards,\nConveyor Automation – A Unit of PACCO\nCoimbatore | Chennai\n+91 98433 13306`
    )
    return `mailto:${item.email}?subject=${subject}&body=${body}`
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
              <div style={{ display: 'grid', gap: '18px' }}>
                {enquiries.map((item) => (
                  <div key={item.id} style={{ background: '#fff', padding: '24px', borderRadius: '8px', border: '1px solid #dfd9ce', borderLeft: '4px solid #b66a32' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginBottom: '10px' }}>
                      <h3>{item.name} {item.company && `(${item.company})`}</h3>
                      <span style={{
                        background: item.status === 'New' ? '#fdecea' : item.status === 'Quoted' ? '#fff4e5' : '#e7f6ec',
                        color: item.status === 'New' ? '#a6261c' : item.status === 'Quoted' ? '#b66a32' : '#1e6b38',
                        padding: '4px 12px', borderRadius: '20px', fontSize: '13px', fontWeight: '700'
                      }}>
                        {item.status}
                      </span>
                    </div>

                    <p><strong>Product:</strong> {item.product} | <strong>Type:</strong> {item.customerType}</p>
                    <p><strong>Phone:</strong> {item.phone} | <strong>Email:</strong> {item.email || 'N/A'}</p>
                    <p style={{ margin: '10px 0', color: '#444' }}><strong>Details:</strong> {item.message}</p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '14px' }}>
                      <a href={getWhatsAppLink(item)} target="_blank" rel="noreferrer" style={{ padding: '8px 14px', background: '#25D366', color: '#fff', borderRadius: '4px', textDecoration: 'none', fontSize: '14px', fontWeight: '600' }}>
                        Reply on WhatsApp
                      </a>

                      {item.email && (
                        <a href={getMailLink(item)} style={{ padding: '8px 14px', background: '#b66a32', color: '#fff', borderRadius: '4px', textDecoration: 'none', fontSize: '14px', fontWeight: '600' }}>
                          Reply via Email
                        </a>
                      )}

                      <select
                        value={item.status}
                        onChange={(e) => updateStatus(item.id, e.target.value)}
                        style={{ padding: '7px 10px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '14px' }}
                      >
                        <option value="New">Status: New</option>
                        <option value="Quoted">Status: Quoted</option>
                        <option value="Closed">Status: Closed</option>
                      </select>

                      <button onClick={() => handleDelete(item.id)} style={{ padding: '8px 14px', background: '#c0392b', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '14px' }}>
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
