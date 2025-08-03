import { useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { Phone, Mail, MapPin, MessageSquare } from 'lucide-react'

const ContactPage = () => {
  const { t } = useLanguage()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFormStatus('submitting')

    // Simulate form submission
    setTimeout(() => {
      // In a real app, you would send this data to your backend
      console.log('Form submitted:', formData)
      setFormStatus('success')
      setFormData({ name: '', email: '', message: '' })

      // Reset form status after 3 seconds
      setTimeout(() => {
        setFormStatus('idle')
      }, 3000)
    }, 1000)
  }

  return (
    <div className="min-h-screen pt-20">
      {/* Contact Header */}
      <div className="bg-black py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-4 text-4xl font-bold">{t('contact.title')}</h1>
          <p className="mx-auto max-w-2xl text-lg">{t('contact.description')}</p>
        </div>
      </div>

      {/* Contact Information */}
      <div className="container mx-auto py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Contact Details */}
          <div className="space-y-8">
            <h2 className="text-2xl font-bold">{t('contact.title')}</h2>

            {/* WhatsApp */}
            <div className="flex items-start">
              <div className="mr-4 rounded-full bg-gold/10 p-3">
                <MessageSquare size={24} className="text-gold" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">{t('contact.whatsapp')}</h3>
                <a
                  href="https://wa.me/971507259335"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-gold transition-colors"
                >
                  +971 50 725 9335
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start">
              <div className="mr-4 rounded-full bg-gold/10 p-3">
                <Phone size={24} className="text-gold" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">{t('contact.phone')}</h3>
                <div className="space-y-1">
                  <a
                    href="tel:+971507259335"
                    className="block text-gray-600 hover:text-gold transition-colors"
                  >
                    Mobile: +971 50 725 9335
                  </a>
                  <a
                    href="tel:+97142733553"
                    className="block text-gray-600 hover:text-gold transition-colors"
                  >
                    Office: +971 42 733 553
                  </a>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start">
              <div className="mr-4 rounded-full bg-gold/10 p-3">
                <Mail size={24} className="text-gold" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">{t('contact.email')}</h3>
                <a
                  href="mailto:albaraha101@gmail.com"
                  className="text-gray-600 hover:text-gold transition-colors"
                >
                  albaraha101@gmail.com
                </a>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start">
              <div className="mr-4 rounded-full bg-gold/10 p-3">
                <MapPin size={24} className="text-gold" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">{t('contact.address')}</h3>
                <p className="text-gray-600">{t('contact.addressText')}</p>
              </div>
            </div>

            {/* Google Maps */}
            <div className="mt-8 h-64 w-full overflow-hidden rounded-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.0374342974!2d55.30241491501!3d25.27494998386!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5cfd46e7a1c1%3A0x9e3a376ecf3b640!2sAl%20Baraha%20Furniture!5e0!3m2!1sen!2sae!4v1650000000000!5m2!1sen!2sae"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Al Baraha Furniture Location"
              ></iframe>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-lg bg-white p-8 shadow-lg">
            <h2 className="mb-6 text-2xl font-bold">Send us a message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-gray-700">
                  {t('contact.form.name')}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/50"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-700">
                  {t('contact.form.email')}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/50"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-gray-700">
                  {t('contact.form.message')}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/50"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={formStatus === 'submitting'}
                className="w-full rounded-md bg-gold px-6 py-3 text-black transition-colors hover:bg-gold/80 disabled:bg-gray-400"
              >
                {formStatus === 'submitting'
                  ? 'Sending...'
                  : t('contact.form.submit')}
              </button>

              {/* Form status messages */}
              {formStatus === 'success' && (
                <div className="rounded-md bg-green-50 p-4 text-green-800">
                  Your message has been sent successfully. We'll get back to you soon!
                </div>
              )}

              {formStatus === 'error' && (
                <div className="rounded-md bg-red-50 p-4 text-red-800">
                  There was an error sending your message. Please try again later.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactPage