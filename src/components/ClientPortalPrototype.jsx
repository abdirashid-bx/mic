import { useState } from 'react'

export default function ClientPortalPrototype() {
  const [selectedPackage, setSelectedPackage] = useState(null)
  const [customerName, setCustomerName] = useState('')
  const [phone, setPhone] = useState('')
  const [showPayment, setShowPayment] = useState(false)
  const [pin, setPin] = useState('')
  const [paymentSuccess, setPaymentSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const packages = [
    {
      id: 1,
      name: 'Basic Package',
      speed: '5 Mbps',
      duration: '1 Day',
      price: '$1',
    },
    {
      id: 2,
      name: 'Standard Package',
      speed: '10 Mbps',
      duration: '7 Days',
      price: '$5',
    },
    {
      id: 3,
      name: 'Premium Package',
      speed: '20 Mbps',
      duration: '30 Days',
      price: '$20',
    },
  ]

  const handleBuy = (pkg) => {
    setSelectedPackage(pkg)
    setShowPayment(false)
    setPaymentSuccess(false)
    setPin('')
  }

  const handleContinue = () => {
    if (!customerName || !phone) {
      alert('Please enter name and phone number')
      return
    }

    setLoading(true)

    setTimeout(() => {
      setLoading(false)
      setShowPayment(true)
    }, 2000)
  }

  const handlePinSubmit = () => {
    if (pin.length < 4) {
      alert('Please enter valid PIN')
      return
    }

    setLoading(true)

    setTimeout(() => {
      setLoading(false)
      setPaymentSuccess(true)
    }, 2500)
  }

  const styles = {
    page: {
      minHeight: '100vh',
      backgroundColor: '#f1f5f9',
      padding: '24px',
      color: '#0f172a',
      fontFamily: 'sans-serif',
    },

    container: {
      maxWidth: '1280px',
      margin: '0 auto',
      display: 'flex',
      flexDirection: 'column',
      gap: '32px',
    },

    card: {
      backgroundColor: '#fff',
      borderRadius: '24px',
      padding: '32px',
      border: '1px solid #e2e8f0',
      boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
    },

    title: {
      fontSize: '40px',
      fontWeight: '700',
      marginBottom: '12px',
    },

    subtitle: {
      color: '#64748b',
      fontSize: '18px',
    },

    flowGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
      gap: '16px',
    },

    flowCard: {
      backgroundColor: '#fff',
      borderRadius: '24px',
      padding: '24px',
      textAlign: 'center',
      border: '1px solid #e2e8f0',
      boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
    },

    stepCircle: {
      width: '40px',
      height: '40px',
      borderRadius: '9999px',
      backgroundColor: '#0f172a',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 16px',
      fontWeight: '700',
    },

    sectionGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
      gap: '32px',
    },

    sectionHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '32px',
      gap: '16px',
      flexWrap: 'wrap',
    },

    badge: {
      padding: '10px 16px',
      borderRadius: '16px',
      fontWeight: '600',
      fontSize: '14px',
    },

    packageCard: {
      border: '1px solid #e2e8f0',
      borderRadius: '24px',
      padding: '24px',
      display: 'flex',
      justifyContent: 'space-between',
      gap: '24px',
      flexWrap: 'wrap',
      marginBottom: '24px',
      transition: '0.3s',
    },

    packageTags: {
      display: 'flex',
      gap: '12px',
      marginTop: '12px',
      flexWrap: 'wrap',
    },

    tag: {
      backgroundColor: '#f1f5f9',
      padding: '6px 12px',
      borderRadius: '12px',
      fontSize: '14px',
      fontWeight: '500',
    },

    button: {
      marginTop: '16px',
      backgroundColor: '#0f172a',
      color: '#fff',
      border: 'none',
      padding: '14px 24px',
      borderRadius: '16px',
      fontWeight: '600',
      cursor: 'pointer',
    },

    inputGroup: {
      marginBottom: '24px',
    },

    label: {
      display: 'block',
      marginBottom: '8px',
      fontSize: '14px',
      fontWeight: '500',
      color: '#475569',
    },

    input: {
      width: '100%',
      padding: '16px',
      border: '1px solid #cbd5e1',
      borderRadius: '16px',
      fontSize: '16px',
      boxSizing: 'border-box',
    },

    readonlyInput: {
      width: '100%',
      padding: '16px',
      border: '1px solid #cbd5e1',
      borderRadius: '16px',
      backgroundColor: '#f1f5f9',
      fontSize: '16px',
      boxSizing: 'border-box',
    },

    helperText: {
      marginTop: '8px',
      fontSize: '14px',
      color: '#64748b',
    },

    apiBox: {
      backgroundColor: '#f8fafc',
      border: '1px solid #e2e8f0',
      borderRadius: '24px',
      padding: '20px',
    },

    codeBlock: {
      backgroundColor: '#0f172a',
      color: '#4ade80',
      borderRadius: '16px',
      padding: '16px',
      fontSize: '14px',
      overflowX: 'auto',
    },

    fullButton: {
      width: '100%',
      backgroundColor: '#059669',
      color: '#fff',
      border: 'none',
      padding: '18px',
      borderRadius: '16px',
      fontSize: '18px',
      fontWeight: '700',
      cursor: 'pointer',
      marginTop: '24px',
    },

    darkSection: {
      backgroundColor: '#0f172a',
      color: '#fff',
      borderRadius: '24px',
      padding: '32px',
    },

    darkCode: {
      backgroundColor: 'rgba(0,0,0,0.4)',
      borderRadius: '24px',
      padding: '24px',
      overflowX: 'auto',
      fontSize: '14px',
    },

    successBox: {
      marginTop: '24px',
      padding: '30px',
      borderRadius: '24px',
      backgroundColor: '#dcfce7',
      border: '1px solid #86efac',
    },

    loadingBox: {
      marginTop: '24px',
      padding: '24px',
      borderRadius: '20px',
      backgroundColor: '#fff',
      border: '1px solid #e2e8f0',
      textAlign: 'center',
    },
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* Header */}
        <div style={styles.card}>
          <h1 style={styles.title}>Starlink ISP Client Portal</h1>

          <p style={styles.subtitle}>
            React Frontend Prototype for MikroTik + Waafi Integration
          </p>
        </div>

        {/* Portal Flow */}
        <div style={styles.flowGrid}>
          {[
            'Customer Connects',
            'Choose Package',
            'Enter Details',
            'Waafi Payment',
            'Internet Activated',
          ].map((step, index) => (
            <div key={step} style={styles.flowCard}>
              <div style={styles.stepCircle}>{index + 1}</div>

              <div style={{ fontWeight: '600', fontSize: '18px' }}>
                {step}
              </div>
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div style={styles.sectionGrid}>
          {/* Packages */}
          <div style={styles.card}>
            <div style={styles.sectionHeader}>
              <div>
                <h2 style={{ fontSize: '32px', fontWeight: '700' }}>
                  Internet Packages
                </h2>

                <p style={styles.subtitle}>
                  Customer selects internet package
                </p>
              </div>

              <div
                style={{
                  ...styles.badge,
                  backgroundColor: '#dcfce7',
                  color: '#15803d',
                }}
              >
                React Frontend
              </div>
            </div>

            {packages.map((pkg) => (
              <div key={pkg.id} style={styles.packageCard}>
                <div>
                  <h3 style={{ fontSize: '28px', fontWeight: '700' }}>
                    {pkg.name}
                  </h3>

                  <div style={styles.packageTags}>
                    <span style={styles.tag}>{pkg.speed}</span>

                    <span style={styles.tag}>{pkg.duration}</span>
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '42px', fontWeight: '700' }}>
                    {pkg.price}
                  </div>

                  <button
                    style={styles.button}
                    onClick={() => handleBuy(pkg)}
                  >
                    Buy Package
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Dynamic Customer / Payment Section */}
          <div style={styles.card}>
            {!selectedPackage && (
              <>
                <div style={styles.sectionHeader}>
                  <div>
                    <h2 style={{ fontSize: '32px', fontWeight: '700' }}>
                      Customer Details
                    </h2>

                    <p style={styles.subtitle}>
                      Select package first to continue
                    </p>
                  </div>

                  <div
                    style={{
                      ...styles.badge,
                      backgroundColor: '#dbeafe',
                      color: '#1d4ed8',
                    }}
                  >
                    Payment Form
                  </div>
                </div>

                <p style={{ color: '#64748b' }}>
                  Customer information and payment flow will appear here.
                </p>
              </>
            )}

            {/* Customer Form */}
            {selectedPackage && !showPayment && !paymentSuccess && (
              <>
                <div style={styles.sectionHeader}>
                  <div>
                    <h2 style={{ fontSize: '32px', fontWeight: '700' }}>
                      Customer Details
                    </h2>

                    <p style={styles.subtitle}>
                      Information required before payment
                    </p>
                  </div>

                  <div
                    style={{
                      ...styles.badge,
                      backgroundColor: '#dbeafe',
                      color: '#1d4ed8',
                    }}
                  >
                    Payment Form
                  </div>
                </div>

                <div style={styles.inputGroup}>
                  <label style={styles.label}>Selected Package</label>

                  <input
                    type="text"
                    value={selectedPackage.name}
                    readOnly
                    style={styles.readonlyInput}
                  />
                </div>

                <div style={styles.inputGroup}>
                  <label style={styles.label}>Full Name</label>

                  <input
                    type="text"
                    placeholder="Enter customer name"
                    value={customerName}
                    onChange={(e) =>
                      setCustomerName(e.target.value)
                    }
                    style={styles.input}
                  />
                </div>

                <div style={styles.inputGroup}>
                  <label style={styles.label}>Phone Number</label>

                  <input
                    type="text"
                    placeholder="6137373018"
                    value={phone}
                    onChange={(e) =>
                      setPhone(e.target.value)
                    }
                    style={styles.input}
                  />
                </div>

                <div style={styles.inputGroup}>
                  <label style={styles.label}>Device IP Address</label>

                  <input
                    type="text"
                    value="192.168.88.50"
                    readOnly
                    style={styles.readonlyInput}
                  />

                  <p style={styles.helperText}>
                    MikroTik hotspot automatically captures customer IP address.
                  </p>
                </div>

                <div style={styles.inputGroup}>
                  <label style={styles.label}>MAC Address</label>

                  <input
                    type="text"
                    value="A4:CF:12:8B:91:22"
                    readOnly
                    style={styles.readonlyInput}
                  />

                  <p style={styles.helperText}>
                    MikroTik hotspot automatically detects customer MAC address.
                  </p>
                </div>

                <div style={styles.apiBox}>
                  <div
                    style={{
                      fontWeight: '600',
                      marginBottom: '16px',
                      fontSize: '20px',
                    }}
                  >
                    Data Sent To Backend API
                  </div>

                  <pre style={styles.codeBlock}>
{`{
  name: "${customerName || 'Ahmed Ali'}",
  phone: "${phone || '6137373018'}",
  package: "${selectedPackage.name}",
  ip: "192.168.88.50",
  mac: "A4:CF:12:8B:91:22"
}`}
                  </pre>
                </div>

                <button
                  style={styles.fullButton}
                  onClick={handleContinue}
                >
                  Continue To Waafi Payment
                </button>
              </>
            )}

            {/* Loading */}
            {loading && (
              <div style={styles.loadingBox}>
                <h3>Processing Payment Request...</h3>

                <p style={{ color: '#64748b' }}>
                  Connecting to Waafi payment gateway...
                </p>
              </div>
            )}

            {/* Payment */}
            {showPayment && !paymentSuccess && !loading && (
              <>
                <div style={styles.sectionHeader}>
                  <div>
                    <h2 style={{ fontSize: '32px', fontWeight: '700' }}>
                      Waafi Payment
                    </h2>

                    <p style={styles.subtitle}>
                      Enter your Waafi PIN to complete payment
                    </p>
                  </div>

                  <div
                    style={{
                      ...styles.badge,
                      backgroundColor: '#dcfce7',
                      color: '#15803d',
                    }}
                  >
                    Secure Payment
                  </div>
                </div>

                <div style={styles.apiBox}>
                  <p>
                    <strong>Customer:</strong> {customerName}
                  </p>

                  <p>
                    <strong>Phone:</strong> {phone}
                  </p>

                  <p>
                    <strong>Package:</strong> {selectedPackage.name}
                  </p>

                  <p>
                    <strong>Amount:</strong> {selectedPackage.price}
                  </p>
                </div>

                <div style={styles.inputGroup}>
                  <label style={styles.label}>Waafi PIN</label>

                  <input
                    type="password"
                    placeholder="Enter PIN"
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    style={styles.input}
                  />
                </div>

                <button
                  style={styles.fullButton}
                  onClick={handlePinSubmit}
                >
                  Confirm Payment
                </button>
              </>
            )}

            {/* Success */}
            {paymentSuccess && (
              <div style={styles.successBox}>
                <h1
                  style={{
                    fontSize: '36px',
                    marginBottom: '20px',
                  }}
                >
                  Payment Successful ✅
                </h1>

                <h2>{selectedPackage.name}</h2>

                <p
                  style={{
                    marginTop: '16px',
                    lineHeight: '1.8',
                  }}
                >
                  Customer Name: {customerName}
                  <br />
                  Phone Number: {phone}
                  <br />
                  Internet access activated successfully.
                  <br />
                  MikroTik hotspot access granted.
                  <br />
                  Enjoy your internet connection 🚀
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Backend Process */}
        <div style={styles.card}>
          <div style={styles.sectionHeader}>
            <div>
              <h2 style={{ fontSize: '32px', fontWeight: '700' }}>
                Backend Automation Flow
              </h2>

              <p style={styles.subtitle}>
                What happens after customer clicks payment
              </p>
            </div>

            <div
              style={{
                ...styles.badge,
                backgroundColor: '#f3e8ff',
                color: '#7e22ce',
              }}
            >
              Node.js Backend
            </div>
          </div>

          <div style={styles.flowGrid}>
            {[
              'Receive Customer Data',
              'Create Waafi Payment Request',
              'Verify Payment Callback',
              'Connect To MikroTik API',
              'Enable Internet Access',
            ].map((item, index) => (
              <div
                key={item}
                style={{
                  border: '1px solid #e2e8f0',
                  borderRadius: '24px',
                  padding: '20px',
                  textAlign: 'center',
                }}
              >
                <div style={styles.stepCircle}>{index + 1}</div>

                <div style={{ fontWeight: '600' }}>{item}</div>
              </div>
            ))}
          </div>
        </div>

        {/* MikroTik Example */}
        <div style={styles.darkSection}>
          <div style={styles.sectionHeader}>
            <div>
              <h2 style={{ fontSize: '32px', fontWeight: '700' }}>
                MikroTik Hotspot API Example
              </h2>

              <p style={{ color: '#cbd5e1', marginTop: '8px' }}>
                User automatically created after payment success
              </p>
            </div>

            <div
              style={{
                ...styles.badge,
                backgroundColor: 'rgba(16,185,129,0.2)',
                color: '#86efac',
              }}
            >
              RouterOS API
            </div>
          </div>

          <pre style={styles.darkCode}>
{`/ip hotspot user add
name="${phone || '6137373018'}"
password="1234"
profile="10mbps-7days"
mac-address="A4:CF:12:8B:91:22"`}
          </pre>
        </div>
      </div>
    </div>
  )
}