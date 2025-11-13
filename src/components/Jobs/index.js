import {BsSearch} from 'react-icons/bs'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {Component} from 'react'

import Header from '../Header'
import Profile from '../Profile'
import FiltersGroup from '../FiltersGroup'
import AllJobs from '../AllJobs'

import './index.css'

const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

const apiResponseStatusValues = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  loading: 'LOADING',
}

class Jobs extends Component {
  state = {
    apiResponseStatus: apiResponseStatusValues.initial,
    jobsData: {},
    searchInput: '',
    employmentType: '',
    minimumPackage: '',
    searchValue: '',
  }

  componentDidMount() {
    this.getJobDetails()
  }

  onSearchInputKeyDown = event => {
    if (event.key === 'Enter') {
      this.setState(
        {
          searchInput: event.target.value,
        },
        this.getJobDetails,
      )
    }
  }

  onSearchInputChange = event => {
    this.setState({
      searchValue: event.target.value,
    })
  }

  onSearchButtonClick = () => {
    this.setState(
      prevState => ({
        searchInput: prevState.searchValue,
      }),
      this.getJobDetails,
    )
  }

  onEmploymentTypeChange = employmentType => {
    this.setState({employmentType}, this.getJobDetails)
  }

  onMinimumPackageChange = minimumPackage => {
    this.setState({minimumPackage}, this.getJobDetails)
  }

  getJobDetails = async () => {
    this.setState({
      apiResponseStatus: apiResponseStatusValues.loading,
    })
    const {searchInput, minimumPackage, employmentType} = this.state
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/jobs?employment_type=${employmentType}&minimum_package=${minimumPackage}&search=${searchInput}`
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
        console.log(data)
        const formattedData = {
          jobs: data.jobs.map(each => ({
            companyLogoUrl: each.company_logo_url,
            employmentType: each.employment_type,
            id: each.id,
            jobDescription: each.job_description,
            location: each.location,
            packagePerAnnum: each.package_per_annum,
            rating: each.rating,
            title: each.title,
          })),
        }

        this.setState({
          jobsData: formattedData,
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
    const {jobsData} = this.state

    return <AllJobs jobsData={jobsData} />
  }

  renderFailure() {
    return (
      <div className='all-jobs-bg-container'>
        <div className='no-jobs-container'>
          <img
            alt='failure view'
            className='no-jobs-image'
            src='https://assets.ccbp.in/frontend/react-js/failure-img.png'
          />
          <h1 className='no-jobs-heading'>Oops! Something Went Wrong</h1>
          <p className='no-jobs-description'>
            We cannot seem to find the page you are looking for.
          </p>
          <button
            type='button'
            onClick={this.getJobDetails}
            className='try-again-btn'
          >
            Retry
          </button>
        </div>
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
          <div className='all-jobs-loader-container' data-testid='loader'>
            <Loader type='ThreeDots' color='#ffffff' height='50' width='50' />
          </div>
        )
      default:
        return null
    }
  }

  render() {
    const {searchValue} = this.state

    return (
      <>
        <Header />
        <div className='jobs-bg-container'>
          <div className='input-sm-container'>
            <input
              className='search-input'
              placeholder='Search'
              type='search'
              value={searchValue}
              onChange={this.onSearchInputChange}
              onKeyDown={this.onSearchInputKeyDown}
            />
            <button
              className='search-button'
              type='button'
              data-testid='searchButton'
            >
              <BsSearch className='search-icon' />
            </button>
          </div>
          <div className='profile-and-filters-container'>
            <Profile />
            <FiltersGroup
              onEmploymentTypeChange={this.onEmploymentTypeChange}
              onMinimumPackageChange={this.onMinimumPackageChange}
              employmentTypesList={employmentTypesList}
              salaryRangesList={salaryRangesList}
            />
          </div>
          <div className='jobs-main-container'>
            <div className='input-lg-container'>
              <input
                className='search-input'
                placeholder='Search'
                type='search'
                value={searchValue}
                onChange={this.onSearchInputChange}
                onKeyDown={this.onSearchInputKeyDown}
              />
              <button
                onClick={this.onSearchButtonClick}
                className='search-button'
                type='button'
                data-testid='searchButton'
              >
                <BsSearch className='search-icon' />
              </button>
            </div>
            {this.renderProfileDetails()}
          </div>
        </div>
      </>
    )
  }
}

export default Jobs
