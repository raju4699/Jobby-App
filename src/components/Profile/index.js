import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {Component} from 'react'
import './index.css'

const apiResponseStatusValues = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  loading: 'LOADING',
}

class Profile extends Component {
  state = {
    apiResponseStatus: apiResponseStatusValues.initial,
    profileData: {},
  }

  componentDidMount() {
    this.getProfileDetails()
  }

  getProfileDetails = async () => {
    this.setState({
      apiResponseStatus: apiResponseStatusValues.loading,
    })
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = 'https://apis.ccbp.in/profile'
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    try {
      const response = await fetch(apiUrl, options)
      if (response.ok) {
        const data = await response.json()
        const profileDetails = {
          name: data.profile_details.name,
          profileImageUrl: data.profile_details.profile_image_url,
          shortBio: data.profile_details.short_bio,
        }
        const formattedData = {profileDetails}
        this.setState({
          profileData: formattedData,
          apiResponseStatus: apiResponseStatusValues.success,
        })
      } else {
        this.setState({
          apiResponseStatus: apiResponseStatusValues.failure,
        })
      }
    } catch {
      this.setState({
        apiResponseStatus: apiResponseStatusValues.failure,
      })
    }
  }

  renderSuccess() {
    const {profileData} = this.state
    const {profileDetails} = profileData
    const {name, profileImageUrl, shortBio} = profileDetails

    return (
      <div className="profile-bg">
        <img
          alt="profile"
          className="profile-avatar-image"
          src={profileImageUrl}
        />
        <h1 className="profile-name">{name}</h1>
        <p className="profile-bio">{shortBio}</p>
      </div>
    )
  }

  renderFailure() {
    return (
      <button
        type="button"
        onClick={this.getProfileDetails}
        className="try-again-btn"
      >
        Retry
      </button>
    )
  }

  renderProfileDetails() {
    const {apiResponseStatus} = this.state

    switch (apiResponseStatus) {
      case apiResponseStatusValues.success:
        return this.renderSuccess()
      case apiResponseStatusValues.failure:
        return this.renderFailure()
      case apiResponseStatusValues.loading:
        return (
          <div className="loader-container" data-testid="loader">
            <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
          </div>
        )
      default:
        return null
    }
  }

  render() {
    return (
      <div className="profile-bg-container">{this.renderProfileDetails()}</div>
    )
  }
}

export default Profile
