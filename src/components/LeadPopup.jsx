import { useState, useEffect } from 'react'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase'

function LeadPopup() {
  const [isOpen, setIsOpen] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    // Do not show again if already dismissed or submitted in this session
    if (sessionStorage.getItem('paccoPopupHandled')) return

    // Trigger popup after 2 minutes (120,000 ms)
    const timer = setTimeout(() => {
      setIsOpen(true)
    }, 120000)

    return () => clearTimeout(timer)
  }, [])

  const handleClose = () => {
    setIsOpen(false)
    sessionStorage.setItem('paccoPopupHandled', 'true')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await addDoc(collection(db, 'enquiries'), {
        name: name.trim() || 'Website Visitor',
        company: '',
        phone: phone.trim() || 'Not Provided',
        email: email.trim(),
        product: 'General / Brochure Request (2-Min Popup)',
        customerType: 'Website Lead',
        message: 'Requested catalog / callback via 2-minute website popup.',
        status: 'New',
        createdAt: serverTimestamp()
      })
      setSubmitted(true)
      sessionStorage.setItem('paccoPopupHandled', 'true')
      setTimeout(() => {
        setIsOpen(false)
      }, 2200)
    } catch (err) {
      alert('Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (!isOpen) return null

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.6)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        zIndex: 9999
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '430px',
          background: '#ffffff',
          borderRadius: '12px',
          padding: '32px 28px',
          borderTop: '5px solid #b66a32',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.28)'
        }}
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          aria-label="Close popup"
          style={{
            position: 'absolute',
            top: '14px',
            right: '16px',
            background: '#f4f1eb',
            border: 'none',
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            fontSize: '16px',
            fontWeight: '700',
            color: '#292929',
            cursor: 'pointer'
          }}
        >
          ✕
        </button>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{ fontSize: '36px', marginBottom: '10px' }}>✅</div>
            <h3 style={{ margin: '0 0 8px', color: '#292929' }}>Thank You!</h3>
            <p style={{ margin: 0, color: '#555', fontSize: '14px' }}>
              Our PACCO Automation team will reach out to your email shortly.
            </p>
          </div>
        ) : (
          <>
            <span
              style={{
                display: 'inline-block',
                fontSize: '11px',
                fontWeight: '700',
                letterSpacing: '1.5px',
                color: '#b66a32',
                marginBottom: '8px'
              }}
            >
              PACCO AUTOMATION
            </span>
            <h2 style={{ margin: '0 0 8px', fontSize: '22px', color: '#252525' }}>
              Looking for Custom Conveyor Solutions?
            </h2>
            <p style={{ margin: '0 0 20px', fontSize: '14px', color: '#666', lineHeight: '1.5' }}>
              Share your email to receive our product catalog and get a free consultation from our engineering team.
            </p>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Your Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '11px 13px',
                  marginBottom: '12px',
                  borderRadius: '6px',
                  border: '1px solid #d5cabc',
                  fontSize: '14px',
                  boxSizing: 'border-box'
                }}
              />

              <input
                type="email"
                placeholder="Work / Business Email *"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '11px 13px',
                  marginBottom: '12px',
                  borderRadius: '6px',
                  border: '1px solid #d5cabc',
                  fontSize: '14px',
                  boxSizing: 'border-box'
                }}
              />

              <input
                type="tel"
                placeholder="Phone / WhatsApp Number (Optional)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                style={{
                  width: '100%',
                  padding: '11px 13px',
                  marginBottom: '16px',
                  borderRadius: '6px',
                  border: '1px solid #d5cabc',
                  fontSize: '14px',
                  boxSizing: 'border-box'
                }}
              />

              <button
                type="submit"
                disabled={submitting}
                style={{
                  width: '100%',
                  padding: '12px',
                  background: '#b66a32',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '15px',
                  fontWeight: '700',
                  cursor: 'pointer'
                }}
              >
                {submitting ? 'Submitting...' : 'Get Catalog & Callback →'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

export default LeadPopup
