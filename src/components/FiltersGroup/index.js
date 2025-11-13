import {Component} from 'react'
import './index.css'

class FiltersGroup extends Component {
  state = {
    employmentTypes: [],
    salaryRange: '',
  }

  onCheckBoxChange = event => {
    const {checked, value} = event.target
    if (checked) {
      this.setState(
        prevState => ({
          employmentTypes: [...prevState.employmentTypes, value],
        }),
        this.onSubmitEmployment,
      )
    } else {
      this.setState(
        prevState => ({
          employmentTypes: prevState.employmentTypes.filter(
            each => each !== value,
          ),
        }),
        this.onSubmitEmployment,
      )
    }
  }

  onRadioChange = event => {
    this.setState(
      {
        salaryRange: event.target.value,
      },
      this.onSubmitPackage,
    )
  }

  onSubmitEmployment = () => {
    const {employmentTypes} = this.state
    const {onEmploymentTypeChange} = this.props

    onEmploymentTypeChange(employmentTypes.join(','))
  }

  onSubmitPackage = () => {
    const {salaryRange} = this.state
    const {onMinimumPackageChange} = this.props

    onMinimumPackageChange(salaryRange)
  }

  render() {
    const {employmentTypesList, salaryRangesList} = this.props

    return (
      <>
        <hr className="horizontal-line" />
        <h1 className="filter-group-heading">Type of Employment</h1>
        <ul className="filter-group-list-container">
          {employmentTypesList.map(each => (
            <li className="filter-group-list-item" key={each.employmentTypeId}>
              <input
                name="employment"
                className="checkbox-element"
                id={`employment-${each.employmentTypeId}`}
                type="checkbox"
                onChange={this.onCheckBoxChange}
                value={each.employmentTypeId}
              />
              <label
                className="filter-label-element"
                htmlFor={`employment-${each.employmentTypeId}`}
              >
                {each.label}
              </label>
            </li>
          ))}
        </ul>
        <hr className="horizontal-line" />
        <h1 className="filter-group-heading">Salary range</h1>
        <ul className="filter-group-list-container">
          {salaryRangesList.map(each => (
            <li className="filter-group-list-item" key={each.salaryRangeId}>
              <input
                name="salary"
                className="radio-element"
                id={`salary-${each.salaryRangeId}`}
                type="radio"
                value={each.salaryRangeId}
                onChange={this.onRadioChange}
              />
              <label
                className="filter-radio-label-element"
                htmlFor={`salary-${each.salaryRangeId}`}
              >
                {each.label}
              </label>
            </li>
          ))}
        </ul>
      </>
    )
  }
}

export default FiltersGroup
