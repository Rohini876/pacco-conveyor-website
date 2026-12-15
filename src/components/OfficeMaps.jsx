import React from 'react'

function OfficeMaps() {
  const cbeEmbed = React.createElement('iframe', {
    title: 'Coimbatore Office Map',
    src: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7831.334118960107!2d76.97185635495968!3d11.06356933292525!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8f7deb75247db%3A0xb1d27feae0423d28!2sINTERO%20PACTEC%20INDIA%20PVT%20LTD!5e0!3m2!1sen!2sin!4v1797317276504!5m2!1sen!2sin',
    width: '100%',
    height: '320',
    style: { border: 0 },
    loading: 'lazy',
    referrerPolicy: 'strict-origin-when-cross-origin'
  })

  const chnEmbed = React.createElement('iframe', {
    title: 'Chennai Office Map',
    src: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d971.4494441127473!2d80.17038743313036!3d13.11199370212745!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526390adbba945%3A0xcbe66437f9e8c67b!2s229%2C%209th%20St%2C%20Pattravakkam%2C%20Pattara%20Vakkam%2C%20Sidco%20Industrial%20Estate%2C%20Ambattur%2C%20Chennai%2C%20Tamil%20Nadu%20600058!5e0!3m2!1sen!2sin!4v1797317412849!5m2!1sen!2sin',
    width: '100%',
    height: '320',
    style: { border: 0 },
    loading: 'lazy',
    referrerPolicy: 'strict-origin-when-cross-origin'
  })

  return (
    <section className="contact-map-section">
      <div className="map-header">
        <span className="eyebrow">OUR OFFICE LOCATIONS</span>
        <h2>Locate Our Coimbatore &amp; Chennai Offices</h2>
      </div>

      <div className="dual-maps-grid">
        <div className="office-map-card" id="coimbatore-map">
          <div className="office-map-info">
            <span className="branch-tag">BRANCH 01 • HEAD OFFICE &amp; WORKS</span>
            <h3>Coimbatore Office</h3>
            <p>
              No.10, Bharathi St, Om Sakthi Industrial Nagar,<br />
              Chinnavedampatti, Coimbatore – 641049.
            </p>
          </div>
          <div className="map-wrapper">{cbeEmbed}</div>
        </div>

        <div className="office-map-card" id="chennai-map">
          <div className="office-map-info">
            <span className="branch-tag">BRANCH 02 • CHENNAI UNIT</span>
            <h3>Chennai Office</h3>
            <p>
              229, 9th St, Pattravakkam, SIDCO Industrial Estate,<br />
              Ambattur, Chennai, Tamil Nadu – 600058.
            </p>
          </div>
          <div className="map-wrapper">{chnEmbed}</div>
        </div>
      </div>
    </section>
  )
}

export default OfficeMaps
