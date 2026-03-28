import { navLinks } from '../data/constants'

const Nav = ({ activeSection }) => (
    <nav>
        <div className="nav-logo">TAR.dev</div>
        <ul className="nav-links">
            {navLinks.map((link) => (
                <li key={link.id}>
                    <a className={activeSection === link.id ? 'active' : ''} href={`#${link.id}`}>
                        {link.label}
                    </a>
                </li>
            ))}
        </ul>
    </nav>
)

export default Nav
