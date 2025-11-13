import {Component} from 'react'

import JobCard from '../JobCard'

import './index.css'

class AllJobs extends Component {
  render() {
    const {jobsData} = this.props
    const {jobs} = jobsData

    if (!jobsData.jobs || jobsData.jobs.length === 0) {
      return (
        <div className="all-jobs-bg-container">
          <div className="no-jobs-container">
            <img
              alt="no jobs"
              className="no-jobs-image"
              src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
            />
            <h1 className="no-jobs-heading">No Jobs Found</h1>
            <p className="no-jobs-description">
              We could not find any jobs. Try other filters.
            </p>
          </div>
        </div>
      )
    }

    return (
      <ul className="job-card-list-container">
        {jobs.map(each => (
          <JobCard key={each.id} jobDetails={each} />
        ))}
      </ul>
    )
  }
}

export default AllJobs
