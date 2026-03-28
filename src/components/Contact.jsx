import SectionHeader from './SectionHeader'
import ContactForm from './ContactForm'
import { contactItems } from '../data/constants'
import { initialsFrom } from '../utils/helpers'

const ContactItem = ({ item }) => (
    <a className="contact-item reveal" href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
        <div className="contact-icon">{initialsFrom(item.label)}</div>
        <div className="contact-detail">
            <div className="contact-label">{item.label}</div>
            <div className="contact-value">{item.value}</div>
        </div>
    </a>
)

const Contact = () => (
    <section id="contact">
        <div className="container">
            <SectionHeader
                tag="Contact"
                title="Travaillons <span>ensemble</span>"
                desc="Je suis ouvert à toute opportunité de stage de fin d'études. N'hésitez pas à me contacter !"
            />
            <div className="contact-inner">
                <div>
                    <div className="contact-info">
                        {contactItems.map((item) => (
                            <ContactItem item={item} key={item.label} />
                        ))}
                    </div>
                </div>
                <ContactForm />
            </div>
        </div>
    </section>
)

export default Contact
