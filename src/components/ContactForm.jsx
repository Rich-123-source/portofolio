import { useState } from 'react'
import emailjs from '@emailjs/browser'
import './ContactForm.css'

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const SuccessState = ({ onReset }) => (
    <div className="cf-success">
        <div className="cf-success-icon">&#10003;</div>
        <h3 className="cf-success-title">Message envoyé !</h3>
        <p className="cf-success-desc">
            Merci pour votre message. Je vous répondrai dans les plus brefs délais.
        </p>
        <button className="cf-reset-btn" onClick={onReset}>
            ← Envoyer un autre message
        </button>
    </div>
)

const ContactForm = () => {
    const [formData, setFormData] = useState({
        from_name: '',
        from_email: '',
        subject: '',
        message: '',
    })
    const [isLoading, setIsLoading] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)
    const [errorMsg, setErrorMsg] = useState('')
    const [charCount, setCharCount] = useState(0)

    const handleChange = (e) => {
        const { id, value } = e.target
        setFormData((prev) => ({ ...prev, [id]: value }))
        if (id === 'message') setCharCount(value.length)
        if (errorMsg) setErrorMsg('')
    }

    const validate = () => {
        if (!formData.from_name.trim()) return 'Veuillez saisir votre nom.'
        if (!EMAIL_REGEX.test(formData.from_email)) return 'Adresse email invalide.'
        if (!formData.subject) return 'Veuillez choisir un sujet.'
        if (!formData.message.trim() || formData.message.trim().length < 10)
            return 'Message trop court (10 caractères minimum).'
        return null
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const error = validate()
        if (error) {
            setErrorMsg(error)
            return
        }

        setIsLoading(true)
        setErrorMsg('')

        try {
            const templateParams = {
                name: formData.from_name,
                email: formData.from_email,
                title: formData.subject,
                message: formData.message,
                reply_to: formData.from_email,
            }
            await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, {
                publicKey: PUBLIC_KEY,
            })
            setIsSuccess(true)
        } catch (err) {
            console.error('EmailJS error:', err)
            setErrorMsg('Erreur lors de l\'envoi. Réessayez ou contactez-moi directement par email.')
        } finally {
            setIsLoading(false)
        }
    }

    const resetForm = () => {
        setFormData({ from_name: '', from_email: '', subject: '', message: '' })
        setCharCount(0)
        setIsSuccess(false)
        setErrorMsg('')
    }

    return (
        <div className="contact-form">
            {isSuccess ? (
                <SuccessState onReset={resetForm} />
            ) : (
                <form className="cf-form" onSubmit={handleSubmit} noValidate>
                    <div className="form-title">Envoyer un message</div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="from_name">Nom complet</label>
                        <input
                            id="from_name"
                            type="text"
                            className="form-input"
                            placeholder="Votre nom complet"
                            value={formData.from_name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="from_email">Email</label>
                        <input
                            id="from_email"
                            type="email"
                            className="form-input"
                            placeholder="votre@email.com"
                            value={formData.from_email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="subject">Sujet</label>
                        <input
                            id="subject"
                            type="text"
                            className="form-input"
                            placeholder="Ex: Stage de fin d'études, Collaboration..."
                            value={formData.subject}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="message">Message</label>
                        <textarea
                            id="message"
                            className="form-textarea"
                            placeholder="Décrivez votre opportunité ou votre projet..."
                            value={formData.message}
                            onChange={handleChange}
                            maxLength={500}
                            required
                        />
                        <div className="cf-char-count">{charCount}/500</div>
                    </div>

                    {errorMsg && (
                        <div className="cf-error-alert">{errorMsg}</div>
                    )}

                    <button
                        className="btn-primary cf-submit-btn"
                        type="submit"
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <>
                                <span className="cf-spinner" />
                                Envoi en cours...
                            </>
                        ) : (
                            'Envoyer le message'
                        )}
                    </button>
                </form>
            )}
        </div>
    )
}

export default ContactForm
