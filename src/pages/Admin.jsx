
import { useState, useEffect } from 'react'
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
  serverTimestamp
} from 'firebase/firestore'

import {
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from 'firebase/auth'

import {
  ref,
  uploadBytes,
  getDownloadURL
} from 'firebase/storage'

import { db, auth, storage } from '../firebase'
import Header from '../components/Header'

function Admin() {
  const [user, setUser] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')

  const [activeTab, setActiveTab] = useState('enquiries')
  const [enquiries, setEnquiries] = useState([])
  const [products, setProducts] = useState([])

  const [prodName, setProdName] = useState('')
  const [prodCategory, setProdCategory] = useState('Conveyor Systems')
  const [prodDesc, setProdDesc] = useState('')
  const [prodImageUrl, setProdImageUrl] = useState('')
  const [prodImageFile, setProdImageFile] = useState(null)
  const [savingProduct, setSavingProduct] = useState(false)

  // Check Admin Login
  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setAuthLoading(false)
    })

    return () => unsubAuth()
  }, [])

  // Fetch Enquiries and Products
  useEffect(() => {
    if (!user) return

    const qEnq = query(
      collection(db, 'enquiries'),
      orderBy('createdAt', 'desc')
    )

    const unsubEnq = onSnapshot(qEnq, (snapshot) => {
      setEnquiries(
        snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data()
        }))
      )
    })

    const qProd = query(
      collection(db, 'products'),
      orderBy('createdAt', 'desc')
    )

    const unsubProd = onSnapshot(qProd, (snapshot) => {
      setProducts(
        snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data()
        }))
      )
    })

    return () => {
      unsubEnq()
      unsubProd()
    }
  }, [user])

  // Admin Login
  const handleLogin = async (e) => {
    e.preventDefault()
    setLoginError('')

    try {
      await signInWithEmailAndPassword(auth, email, password)
    } catch (err) {
      setLoginError('Invalid admin email or password.')
    }
  }

  // Admin Logout
  const handleLogout = async () => {
    await signOut(auth)
  }

  // Update Enquiry Status
  const updateStatus = async (id, newStatus) => {
    await updateDoc(doc(db, 'enquiries', id), {
      status: newStatus
    })
  }

  // Delete Enquiry
  const handleDeleteEnquiry = async (id) => {
    if (window.confirm('Delete this enquiry?')) {
      await deleteDoc(doc(db, 'enquiries', id))
    }
  }

  // WhatsApp Reply Link
  const getWhatsAppLink = (item) => {
    const cleanPhone = (item.phone || '').replace(/[^0-9]/g, '')

    const phoneWithCode =
      cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone

    const text = encodeURIComponent(
      `Hello ${item.name}, thank you for contacting Conveyor Automation – A Unit of PACCO regarding your enquiry for *${item.product}*. Our engineering team would like to discuss your requirements.`
    )

    return `https://wa.me/${phoneWithCode}?text=${text}`
  }

  // Email Reply Link
  const getMailLink = (item) => {
    const subject = encodeURIComponent(
      `Quotation / Enquiry Response: ${item.product} – PACCO Automation`
    )

    const body = encodeURIComponent(
      `Dear ${item.name},

Thank you for reaching out to Conveyor Automation – A Unit of PACCO regarding ${item.product}.

We have reviewed your details:
"${item.message}"

Please let us know a convenient time to discuss specifications and share our quotation.

Best Regards,
Conveyor Automation – A Unit of PACCO
Coimbatore | Chennai
+91 98433 13306`
    )

    return `mailto:${item.email}?subject=${subject}&body=${body}`
  }

  // Add New Product
  const handleAddProduct = async (e) => {
    e.preventDefault()
    setSavingProduct(true)

    try {
      let finalImageUrl = prodImageUrl.trim()

      if (prodImageFile) {
        const storageRef = ref(
          storage,
          `products/${Date.now()}_${prodImageFile.name}`
        )

        await uploadBytes(storageRef, prodImageFile)
        finalImageUrl = await getDownloadURL(storageRef)
      }

      const generatedSlug = prodName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')

      await addDoc(collection(db, 'products'), {
        name: prodName.trim(),
        slug: generatedSlug,
        category: prodCategory,
        description: prodDesc.trim(),
        image: finalImageUrl || '/images/beltconveyor.jpg',
        isActive: true,
        createdAt: serverTimestamp()
      })

      setProdName('')
      setProdDesc('')
      setProdImageUrl('')
      setProdImageFile(null)

      alert('New product added successfully!')
    } catch (err) {
      alert('Error adding product: ' + err.message)
    } finally {
      setSavingProduct(false)
    }
  }

  // Show / Hide Product
  const toggleProductActive = async (item) => {
    await updateDoc(doc(db, 'products', item.id), {
      isActive: !item.isActive
    })
  }

  // Delete Product
  const handleDeleteProduct = async (id) => {
    if (window.confirm('Delete this product?')) {
      await deleteDoc(doc(db, 'products', id))
    }
  }

  // Loading Screen
  if (authLoading) {
    return (
      <>
        <Header />

        <main
          style={{
            padding: '80px 20px',
            textAlign: 'center'
          }}
        >
          Loading admin session...
        </main>
      </>
    )
  }

  return (
    <>
      <Header />

      <main
        style={{
          maxWidth: '1100px',
          margin: '50px auto',
          padding: '0 6%',
          minHeight: '60vh'
        }}
      >
        {!user ? (
          // Admin Login Form
          <form
            onSubmit={handleLogin}
            style={{
              maxWidth: '400px',
              margin: '60px auto',
              background: '#fff',
              padding: '35px',
              borderRadius: '8px',
              border: '1px solid #dfd9ce'
            }}
          >
            <h2 style={{ marginBottom: '16px' }}>
              PACCO Admin Login
            </h2>

            {loginError && (
              <p
                style={{
                  color: '#c0392b',
                  fontSize: '13px',
                  marginBottom: '12px'
                }}
              >
                {loginError}
              </p>
            )}

            <input
              type="email"
              placeholder="Admin Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: '100%',
                padding: '12px',
                marginBottom: '12px',
                borderRadius: '5px',
                border: '1px solid #ccc'
              }}
              required
            />

            <input
              type="password"
              placeholder="Admin Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: '100%',
                padding: '12px',
                marginBottom: '16px',
                borderRadius: '5px',
                border: '1px solid #ccc'
              }}
              required
            />

            <button
              type="submit"
              style={{
                width: '100%',
                padding: '12px',
                background: '#b66a32',
                color: '#fff',
                border: 'none',
                borderRadius: '5px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Login to Dashboard
            </button>
          </form>
        ) : (
          // Admin Dashboard
          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '12px',
                marginBottom: '24px',
                paddingBottom: '16px',
                borderBottom: '1px solid #dfd9ce'
              }}
            >
              <div>
                <h1 style={{ margin: 0 }}>
                  PACCO Admin Dashboard
                </h1>

                <p
                  style={{
                    margin: '4px 0 0',
                    fontSize: '13px',
                    color: '#666'
                  }}
                >
                  Signed in as {user.email}
                </p>
              </div>

              <button
                onClick={handleLogout}
                style={{
                  padding: '8px 16px',
                  background: '#252525',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  fontWeight: '600'
                }}
              >
                Logout
              </button>
            </div>

            {/* Dashboard Tabs */}
            <div
              style={{
                display: 'flex',
                gap: '12px',
                flexWrap: 'wrap',
                marginBottom: '28px'
              }}
            >
              <button
                onClick={() => setActiveTab('enquiries')}
                style={{
                  padding: '10px 20px',
                  background:
                    activeTab === 'enquiries' ? '#b66a32' : '#fff',
                  color:
                    activeTab === 'enquiries' ? '#fff' : '#252525',
                  border: '1px solid #b66a32',
                  borderRadius: '6px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Customer Enquiries ({enquiries.length})
              </button>

              <button
                onClick={() => setActiveTab('products')}
                style={{
                  padding: '10px 20px',
                  background:
                    activeTab === 'products' ? '#b66a32' : '#fff',
                  color:
                    activeTab === 'products' ? '#fff' : '#252525',
                  border: '1px solid #b66a32',
                  borderRadius: '6px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Product Manager ({products.length})
              </button>
            </div>

            {/* Customer Enquiries */}
            {activeTab === 'enquiries' && (
              <div>
                {enquiries.length === 0 ? (
                  <p>No enquiries received yet.</p>
                ) : (
                  <div style={{ display: 'grid', gap: '18px' }}>
                    {enquiries.map((item) => (
                      <div
                        key={item.id}
                        style={{
                          background: '#fff',
                          padding: '24px',
                          borderRadius: '8px',
                          border: '1px solid #dfd9ce',
                          borderLeft: '4px solid #b66a32'
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            flexWrap: 'wrap',
                            gap: '10px',
                            marginBottom: '10px'
                          }}
                        >
                          <h3>
                            {item.name}{' '}
                            {item.company && `(${item.company})`}
                          </h3>

                          <span
                            style={{
                              background:
                                item.status === 'New'
                                  ? '#fdecea'
                                  : item.status === 'Quoted'
                                    ? '#fff4e5'
                                    : '#e7f6ec',
                              color:
                                item.status === 'New'
                                  ? '#a6261c'
                                  : item.status === 'Quoted'
                                    ? '#b66a32'
                                    : '#1e6b38',
                              padding: '4px 12px',
                              borderRadius: '20px',
                              fontSize: '13px',
                              fontWeight: '700'
                            }}
                          >
                            {item.status}
                          </span>
                        </div>

                        <p>Product: {item.product}</p>
                        <p>Type: {item.customerType}</p>
                        <p>Phone: {item.phone}</p>
                        <p>Email: {item.email || 'N/A'}</p>
                        <p>Details: {item.message}</p>

                        <div
                          style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '10px',
                            marginTop: '14px'
                          }}
                        >
                          <a
                            href={getWhatsAppLink(item)}
                            target="_blank"
                            rel="noreferrer"
                            style={{
                              padding: '8px 14px',
                              background: '#25D366',
                              color: '#fff',
                              borderRadius: '4px',
                              textDecoration: 'none',
                              fontSize: '14px',
                              fontWeight: '600'
                            }}
                          >
                            Reply on WhatsApp
                          </a>

                          {item.email && (
                            <a
                              href={getMailLink(item)}
                              style={{
                                padding: '8px 14px',
                                background: '#b66a32',
                                color: '#fff',
                                borderRadius: '4px',
                                textDecoration: 'none',
                                fontSize: '14px',
                                fontWeight: '600'
                              }}
                            >
                              Reply via Email
                            </a>
                          )}

                          <select
                            value={item.status || 'New'}
                            onChange={(e) =>
                              updateStatus(item.id, e.target.value)
                            }
                            style={{
                              padding: '7px 10px',
                              borderRadius: '4px',
                              border: '1px solid #ccc',
                              fontSize: '14px'
                            }}
                          >
                            <option value="New">New</option>
                            <option value="Quoted">Quoted</option>
                            <option value="Closed">Closed</option>
                          </select>

                          <button
                            onClick={() => handleDeleteEnquiry(item.id)}
                            style={{
                              padding: '8px 14px',
                              background: '#c0392b',
                              color: '#fff',
                              border: 'none',
                              borderRadius: '4px',
                              cursor: 'pointer',
                              fontSize: '14px'
                            }}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Product Manager */}
            {activeTab === 'products' && (
              <div>
                <form
                  onSubmit={handleAddProduct}
                  style={{
                    background: '#fff',
                    padding: '24px',
                    borderRadius: '8px',
                    border: '1px solid #dfd9ce',
                    marginBottom: '28px'
                  }}
                >
                  <h2 style={{ marginBottom: '16px' }}>
                    Launch / Add New Product
                  </h2>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns:
                        'repeat(auto-fit, minmax(240px, 1fr))',
                      gap: '14px',
                      marginBottom: '14px'
                    }}
                  >
                    <input
                      type="text"
                      placeholder="Product Name * (e.g., Magnetic Conveyor)"
                      value={prodName}
                      onChange={(e) => setProdName(e.target.value)}
                      style={{
                        padding: '10px',
                        borderRadius: '5px',
                        border: '1px solid #ccc'
                      }}
                      required
                    />

                    <select
                      value={prodCategory}
                      onChange={(e) => setProdCategory(e.target.value)}
                      style={{
                        padding: '10px',
                        borderRadius: '5px',
                        border: '1px solid #ccc'
                      }}
                    >
                      <option value="Conveyor Systems">Conveyor Systems</option>
                      <option value="Packaging Machinery">Packaging Machinery</option>
                      <option value="Material Handling">Material Handling</option>
                      <option value="Robot Solutions">Robot Solutions</option>
                    </select>
                  </div>

                  <textarea
                    placeholder="Short Product Description *"
                    value={prodDesc}
                    onChange={(e) => setProdDesc(e.target.value)}
                    rows="3"
                    style={{
                      width: '100%',
                      padding: '10px',
                      borderRadius: '5px',
                      border: '1px solid #ccc',
                      marginBottom: '14px'
                    }}
                    required
                  />

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns:
                        'repeat(auto-fit, minmax(240px, 1fr))',
                      gap: '14px',
                      marginBottom: '16px'
                    }}
                  >
                    <div>
                      <label>Upload Product Image</label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          setProdImageFile(e.target.files[0] || null)
                        }
                        style={{ fontSize: '13px', display: 'block', marginTop: '8px' }}
                      />
                    </div>

                    <div>
                      <label>Or Paste Image URL / Path</label>
                      <input
                        type="text"
                        placeholder="/images/new-conveyor.jpg"
                        value={prodImageUrl}
                        onChange={(e) => setProdImageUrl(e.target.value)}
                        style={{
                          width: '100%',
                          padding: '9px',
                          borderRadius: '5px',
                          border: '1px solid #ccc',
                          marginTop: '8px'
                        }}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={savingProduct}
                    style={{
                      padding: '11px 22px',
                      background: '#b66a32',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '5px',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                  >
                    {savingProduct ? 'Saving Product...' : '+ Add New Product'}
                  </button>
                </form>

                {/* Product List */}
                <h2 style={{ marginBottom: '14px' }}>
                  New Launched Products ({products.length})
                </h2>

                {products.length === 0 ? (
                  <p>No custom products added from Admin yet.</p>
                ) : (
                  <div style={{ display: 'grid', gap: '14px' }}>
                    {products.map((item) => (
                      <div
                        key={item.id}
                        style={{
                          background: '#fff',
                          padding: '18px',
                          borderRadius: '8px',
                          border: '1px solid #dfd9ce',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          gap: '14px'
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '14px'
                          }}
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            style={{
                              width: '70px',
                              height: '55px',
                              objectFit: 'cover',
                              borderRadius: '6px',
                              background: '#f5f5f5'
                            }}
                          />

                          <div>
                            <h3 style={{ margin: '0 0 4px' }}>
                              {item.name}
                            </h3>

                            <p style={{ fontSize: '13px', color: '#666' }}>
                              {item.category} •{' '}
                              {item.isActive
                                ? 'Visible on Website'
                                : 'Hidden'}
                            </p>
                          </div>
                        </div>

                        <div style={{ display: 'flex', gap: '10px' }}>
                          <button
                            onClick={() => toggleProductActive(item)}
                            style={{
                              padding: '7px 12px',
                              background: item.isActive ? '#e7f6ec' : '#fff4e5',
                              color: item.isActive ? '#1e6b38' : '#b66a32',
                              border: '1px solid currentColor',
                              borderRadius: '4px',
                              cursor: 'pointer',
                              fontSize: '13px',
                              fontWeight: '600'
                            }}
                          >
                            {item.isActive
                              ? 'Active (Click to Hide)'
                              : 'Hidden (Click to Show)'}
                          </button>

                          <button
                            onClick={() => handleDeleteProduct(item.id)}
                            style={{
                              padding: '7px 12px',
                              background: '#c0392b',
                              color: '#fff',
                              border: 'none',
                              borderRadius: '4px',
                              cursor: 'pointer',
                              fontSize: '13px'
                            }}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </main>
    </>
  )
}

export default Admin
