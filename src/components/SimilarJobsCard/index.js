import {BsStarFill, BsFillBriefcaseFill} from 'react-icons/bs'
import {MdLocationOn} from 'react-icons/md'

import './index.css'

const SimilarJobsCard = props => {
  const {similarJobDetails} = props
  const {
    companyLogoUrl,
    employmentType,
    jobDescription,
    location,
    rating,
    title,
  } = similarJobDetails

  return (
    <li className="similar-job-card-bg-container">
      <div className="logo-container">
        <img
          alt="similar job company logo"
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
      <h1 className="description-heading">Description</h1>
      <p className="description">{jobDescription}</p>
      <div className="location-package-container">
        <div className="location-package-icon-container">
          <MdLocationOn className="location-package-icon" />
          <p className="location-package-text">{location}</p>
        </div>
        <div className="location-package-icon-container">
          <BsFillBriefcaseFill className="location-package-icon" />
          <p className="location-package-text">{employmentType}</p>
        </div>
      </div>
    </li>
  )
}

export default SimilarJobsCard
