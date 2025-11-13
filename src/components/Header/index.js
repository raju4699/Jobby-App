import {AiFillHome} from 'react-icons/ai'
import {BsFillBriefcaseFill} from 'react-icons/bs'
import {FiLogOut} from 'react-icons/fi'
import Cookies from 'js-cookie'
import {Link, withRouter} from 'react-router-dom'

import './index.css'

const Header = props => {
  const onLogout = () => {
    Cookies.remove('jwt_token')
    const {history} = props
    history.replace('/login')
  }

  return (
    <ul className="header-container">
      <Link className="link-element" to="/">
        <li>
          <img
            className="header-logo-image"
            alt="website logo"
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
          />
        </li>
      </Link>
      <li className="header-text-container">
        <Link className="link-element" to="/">
          <h1 className="header-text">Home</h1>
        </Link>
        <Link className="link-element" to="/jobs">
          <h1 className="header-text">Jobs</h1>
        </Link>
      </li>
      <li>
        <button type="button" onClick={onLogout} className="logout-button">
          Logout
        </button>
      </li>
      <ul className="header-icons-container">
        <Link className="link-element" to="/">
          <li>
            <button type="button" className="empty-button">
              <AiFillHome className="header-icons" />
            </button>
          </li>
        </Link>
        <Link className="link-element" to="/jobs">
          <li>
            <button type="button" className="empty-button">
              <BsFillBriefcaseFill className="header-icons" />
            </button>
          </li>
        </Link>
        <li>
          <button type="button" onClick={onLogout} className="empty-button">
            <FiLogOut className="header-icons" />
          </button>
        </li>
      </ul>
    </ul>
  )
}

export default withRouter(Header)
