import ContactForm from '../components/ContactForm.jsx'

export default function Contact() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow eyebrow--light">Get in touch</p>
          <h1>Contact &amp; Site Visits</h1>
          <p className="page-hero__lead">
            Tell us what you are looking for — plots, villas, custom house construction, or loan
            guidance — and we will coordinate the next steps.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <ContactForm />
        </div>
      </section>
    </>
  )
}
