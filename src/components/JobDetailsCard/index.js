import {
  BsStarFill,
  BsFillBriefcaseFill,
  BsBoxArrowUpRight,
} from 'react-icons/bs'
import {MdLocationOn} from 'react-icons/md'

import './index.css'

const JobDetailsCard = props => {
  const {jobDetails} = props
  const {
    companyLogoUrl,
    companyWebsiteUrl,
    employmentType,
    jobDescription,
    lifeAtCompany,
    location,
    packagePerAnnum,
    rating,
    title,
    skills,
  } = jobDetails

  return (
    <div className="job-details-card-bg-container">
      <div className="logo-container">
        <img
          alt="job details company logo"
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
      <div className="website-link-container">
        <h1 className="description-heading">Description</h1>
        <a className="website-link-sub-container" href={companyWebsiteUrl}>
          <p className="website-link-text">Visit</p>
          <BsBoxArrowUpRight className="website-link-icon" />
        </a>
      </div>
      <p className="description">{jobDescription}</p>
      <h1 className="description-heading">Skills</h1>
      <ul className="skills-list-container">
        {skills.map(each => (
          <li key={each.name} className="skills-list-item">
            <img
              alt={each.name}
              className="skills-list-item-image"
              src={each.imageUrl}
            />
            <h1 className="skills-list-item-text">{each.name}</h1>
          </li>
        ))}
      </ul>
      <h1 className="description-heading">Life at Company</h1>
      <div className="life-at-company-container">
        <p className="life-at-company-description">
          {lifeAtCompany.description}
        </p>
        <img
          alt="life at company"
          className="life-at-company-image"
          src={lifeAtCompany.imageUrl}
        />
      </div>
    </div>
  )
}

export default JobDetailsCard
