import './Footer.css'
import logo from '../Header/logo.png'
import { Link } from 'react-router-dom'

export default function Footer(){
    return(
        <footer className='foot'>
        <img src={logo} rel='logo' className='log'></img>
        <div className='news-section'>
            <div className='news-section-name'></div>
            <h4>Sections</h4>
                <span>
                    <p><Link to='/politics'>Politics</Link></p>
                </span>
                <span>
                    <p><Link to='/tech'>Tech</Link></p>
                </span>
                <span>
                    <p><Link to='/space'>Space</Link></p>
                </span>
                <span>
                    <p><Link to='/sorrypage'>Research</Link></p>
                </span>
                <span>
                    <p><Link to='/sorrypage'>Sport</Link></p>
                </span>
        </div>
        <p className='copy'>Is.it.true.com © 2025-2025 Is it true</p>
        </footer>
    )
}