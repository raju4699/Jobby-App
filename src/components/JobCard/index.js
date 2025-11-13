import {BsStarFill, BsFillBriefcaseFill} from 'react-icons/bs'
import {MdLocationOn} from 'react-icons/md'
import {Link} from 'react-router-dom'
import './index.css'

const JobCard = props => {
  const {jobDetails} = props
  const {
    companyLogoUrl,
    employmentType,
    id,
    jobDescription,
    location,
    packagePerAnnum,
    rating,
    title,
  } = jobDetails

  return (
    <Link className="job-card-link" to={`/jobs/${id}`}>
      <li className="job-card-bg-container">
        <div className="logo-container">
          <img
            alt="company logo"
            className="company-logo"
            src={companyLogoUrl}
          />
          <div className="logo-text-container">
            <h1 className="title">{title}</h1>
            <div className="rating-container">
              <BsStarFill className="rating-icon" />
              <p className="rating-text">{rating}</p>
            </div>
          </div>
        </div>
        <div className="location-package-container">
          <div className="location-package-sub-container">
            <div className="location-package-icon-container">
              <MdLocationOn className="location-package-icon" />
              <p className="location-package-text">{location}</p>
            </div>
            <div className="location-package-icon-container">
              <BsFillBriefcaseFill className="location-package-icon" />
              <p className="location-package-text">{employmentType}</p>
            </div>
          </div>
          <p className="description-heading">{packagePerAnnum}</p>
        </div>
        <hr className="job-horizontal-line" />
        <h1 className="description-heading">Description</h1>
        <p className="description">{jobDescription}</p>
      </li>
    </Link>
  )
}

export default JobCard
