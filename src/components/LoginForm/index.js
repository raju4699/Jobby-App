import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'
import {Component} from 'react'
import './index.css'

class LoginForm extends Component {
  state = {
    isLoginerror: false,
    username: '',
    password: '',
    errMsg: '',
  }

  onUsernameChange = event => {
    this.setState({
      username: event.target.value,
    })
  }

  onPasswordChange = event => {
    this.setState({
      password: event.target.value,
    })
  }

  validLogin = jwtToken => {
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    const {history} = this.props
    history.replace('/')
  }

  inValidLogin = errMsg => {
    this.setState({errMsg, isLoginerror: true})
  }

  onFormSubmit = async event => {
    event.preventDefault()
    const {username, password} = this.state

    const userDetails = {username, password}
    const apiUrl = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch(apiUrl, options)
    const data = await response.json()
    if (response.ok) {
      this.validLogin(data.jwt_token)
    } else {
      this.inValidLogin(data.error_msg)
    }
  }

  render() {
    const {username, password, isLoginerror, errMsg} = this.state
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }
    return (
      <div className="bg-container">
        <div className="content-container">
          <div className="login-card">
            <form onSubmit={this.onFormSubmit} className="form-container">
              <img
                className="logo-image"
                alt="website logo"
                src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
              />
              <label className="labelElement" htmlFor="username">
                USERNAME
              </label>
              <input
                className="inputElement"
                id="username"
                type="text"
                placeholder="Username"
                value={username}
                onChange={this.onUsernameChange}
              />
              <label className="labelElement" htmlFor="password">
                PASSWORD
              </label>
              <input
                className="inputElement"
                id="password"
                type="password"
                placeholder="Password"
                value={password}
                onChange={this.onPasswordChange}
              />
              <button type="submit" className="login-button">
                Login
              </button>
              {isLoginerror && <p className="err-msg">*{errMsg}</p>}
            </form>
          </div>
        </div>
      </div>
    )
  }
}

export default LoginForm
