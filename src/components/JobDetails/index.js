import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {Component} from 'react'

import Header from '../Header'
import JobDetailsCard from '../JobDetailsCard'
import SimilarJobsCard from '../SimilarJobsCard'

import './index.css'

const apiResponseStatusValues = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  loading: 'LOADING',
}

class JobDetails extends Component {
  state = {
    apiResponseStatus: apiResponseStatusValues.initial,
    jobData: {},
  }

  componentDidMount() {
    this.getJobDetails()
  }

  getJobDetails = async () => {
    this.setState({
      apiResponseStatus: apiResponseStatusValues.loading,
    })
    const {match} = this.props
    const {params} = match
    const {id} = params

    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/jobs/${id}`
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

        const formattedData = {
          jobDetails: {
            companyLogoUrl: data.job_details.company_logo_url,
            companyWebsiteUrl: data.job_details.company_website_url,
            employmentType: data.job_details.employment_type,
            id: data.job_details.id,
            jobDescription: data.job_details.job_description,
            lifeAtCompany: {
              description: data.job_details.life_at_company.description,
              imageUrl: data.job_details.life_at_company.image_url,
            },
            location: data.job_details.location,
            packagePerAnnum: data.job_details.package_per_annum,
            rating: data.job_details.rating,
            title: data.job_details.title,
            skills: data.job_details.skills.map(each => ({
              imageUrl: each.image_url,
              name: each.name,
            })),
          },
          similarJobs: data.similar_jobs.map(each => ({
            companyLogoUrl: each.company_logo_url,
            employmentType: each.employment_type,
            id: each.id,
            jobDescription: each.job_description,
            location: each.location,
            rating: each.rating,
            title: each.title,
          })),
        }

        this.setState({
          jobData: formattedData,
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
    const {jobData} = this.state
    const {jobDetails, similarJobs} = jobData
    return (
      <div className="job-details-content-container">
        <JobDetailsCard jobDetails={jobDetails} />
        <h1 className="similar-jobs-heading">Similar Jobs</h1>
        <ul className="similar-jobs-list-container">
          {similarJobs.map(each => (
            <SimilarJobsCard key={each.id} similarJobDetails={each} />
          ))}
        </ul>
      </div>
    )
  }

  renderFailure() {
    return (
      <div className="job-details-failure-container">
        <img
          alt="failure view"
          className="job-details-failure-image"
          src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        />
        <h1 className="job-details-failure-heading">
          Oops! Something Went Wrong
        </h1>
        <p className="job-details-failure-description">
          We cannot seem to find the page you are looking for.
        </p>
        <button
          type="button"
          onClick={this.getJobDetails}
          className="try-again-btn"
        >
          Retry
        </button>
      </div>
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
      <>
        <Header />
        <div className="job-details-bg-container">
          {this.renderProfileDetails()}
        </div>
      </>
    )
  }
}

export default JobDetails
