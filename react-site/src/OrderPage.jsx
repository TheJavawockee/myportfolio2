import { useRef, useState } from 'react'
import Nav from './components/Nav'
import Footer from './components/Footer'

const products = ['Custom mug', 'T-shirt', 'Jigsaw puzzle', 'Hoodie', 'Tote bag', 'Poster / print', 'Other']
const maxFileSize = 8 * 1024 * 1024

export default function OrderPage() {
  const fileInput = useRef(null)
  const [file, setFile] = useState(null)
  const [error, setError] = useState('')

  function selectFile(event) {
    const next = event.target.files?.[0]
    setError('')
    if (!next) return setFile(null)
    if (!next.type.startsWith('image/')) {
      setError('Please choose an image file (JPG, PNG, GIF, or WebP).')
      event.target.value = ''
      setFile(null)
      return
    }
    if (next.size > maxFileSize) {
      setError('That image is over 8 MB. Please choose a smaller file.')
      event.target.value = ''
      setFile(null)
      return
    }
    setFile(next)
  }

  return <div className="app-root order-app">
    <Nav />
    <main className="order-main">
      <a className="order-back" href="/#projects">← Back to The Javawockee</a>
      <section className="order-layout">
        <div className="order-intro">
          <p className="eyebrow"><span className="eyebrow-mark" /> CUSTOM MERCH · MADE TO ORDER</p>
          <h1>Let’s make<br /><span>it yours.</span></h1>
          <p>Tell me what you have in mind. Share the item, quantity, and any artwork you’d like printed, and I’ll get back to you with the details.</p>
          <div className="order-steps"><span><i>01</i> SEND YOUR IDEA</span><span><i>02</i> GET A PERSONAL REPLY</span><span><i>03</i> CONFIRM YOUR ORDER</span></div>
          <p className="order-email-note">This is an enquiry, so nothing is charged when you submit.</p>
        </div>
        <section className="order-form-card" aria-labelledby="order-form-title">
          <div className="form-heading"><span className="form-step">ORDER ENQUIRY / 01</span><h2 id="order-form-title">What can I make for you?</h2><p>Fields marked <span aria-hidden="true">*</span> are required.</p></div>
          <form className="order-form" action="mailto:thejavawockofficial@gmail.com" method="post" encType="text/plain" onSubmit={(event) => { if (file) { event.preventDefault(); setError('Email apps cannot attach the selected artwork automatically. Please email your image separately and include your name in the subject.'); } }}>
            <div className="form-row product-row">
              <label>Item you’re interested in <span>*</span><select name="Item" required defaultValue=""><option value="" disabled>Select a product</option>{products.map(product => <option key={product} value={product}>{product}</option>)}</select></label>
              <label>Quantity <span>*</span><input name="Quantity" type="number" inputMode="numeric" min="1" max="10000" defaultValue="1" required /></label>
            </div>
            <label>Tell me a little more <span className="optional">OPTIONAL</span><textarea name="Details" rows="4" maxLength="1500" placeholder="Colours, sizes, puzzle piece count, or anything else you have in mind…" /></label>
            <fieldset className="upload-field"><legend>Artwork or image <span className="optional">OPTIONAL</span></legend><p>Add an image you’d like to use, if you have one. JPG, PNG, GIF, or WebP · up to 8 MB.</p><input ref={fileInput} className="visually-hidden" type="file" accept="image/jpeg,image/png,image/gif,image/webp" onChange={selectFile} aria-label="Choose an optional image for your order"/><div className="upload-controls"><button type="button" className="upload-button" onClick={() => fileInput.current?.click()}>Choose an image</button><span className="file-name">{file ? `${file.name} · ${(file.size / 1024 / 1024).toFixed(1)} MB` : 'No image selected'}</span>{file && <button type="button" className="remove-file" onClick={() => { setFile(null); if (fileInput.current) fileInput.current.value = '' }}>Remove</button>}</div></fieldset>
            <div className="form-divider"><span>HOW CAN I REACH YOU?</span></div>
            <div className="form-row"><label>Your name <span>*</span><input name="Name" type="text" autoComplete="name" maxLength="100" placeholder="Name" required /></label><label>Email address <span>*</span><input name="Email" type="email" autoComplete="email" maxLength="254" placeholder="you@example.com" required /></label></div>
            <div className="form-row"><label>Phone number <span className="optional">OPTIONAL</span><input name="Phone" type="tel" autoComplete="tel" maxLength="40" placeholder="If you’d prefer a call or text" /></label><label>Best way to contact you <span>*</span><select name="Contact preference" defaultValue="Email" required><option>Email</option><option>Phone call</option><option>Text message</option></select></label></div>
            <label className="consent"><input type="checkbox" name="Privacy consent" value="Agreed" required /><span>I agree that my details will be used to respond to this order enquiry. <span>*</span></span></label>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="btn btn-primary submit-order" type="submit">Open email to send enquiry <span aria-hidden="true">↗</span></button>
            <p className="privacy-note">Your email app will open with your enquiry details. Attach selected artwork to that email before sending. Don’t include sensitive information.</p>
          </form>
        </section>
      </section>
    </main>
    <Footer />
  </div>
}
