import {Component} from 'react'
import './index.css'

class ReviewsCarousel extends Component {
  state = {index: 0}

  onLeftClick = () => {
    this.setState(prevState => {
      if (prevState.index > 0) {
        return {index: prevState.index - 1}
      }
      return null
    })
  }

  onRightClick = () => {
    const {reviewsList} = this.props
    this.setState(prevState => {
      if (prevState.index < reviewsList.length - 1) {
        return {index: prevState.index + 1}
      }
      return null
    })
  }

  render() {
    const {index} = this.state
    const {reviewsList} = this.props
    const {imgUrl, username, companyName, description} = reviewsList[index]

    return (
      <div className="bg-container">
        <h1 className="main-heading">Reviews</h1>
        <div className="middle-section">
          <button
            data-testid="leftArrow"
            onClick={this.onLeftClick}
            className="arrow-button"
            type="button"
          >
            <img
              className="arrow"
              alt="left arrow"
              src="https://assets.ccbp.in/frontend/react-js/left-arrow-img.png"
            />
          </button>

          <div className="person-container">
            <img className="image" src={imgUrl} alt={username} />
            <p className="username">{username}</p>
            <p className="companyName">{companyName}</p>
            <p className="description">{description}</p>
          </div>

          <button
            data-testid="rightArrow"
            onClick={this.onRightClick}
            className="arrow-button"
            type="button"
          >
            <img
              className="arrow"
              alt="right arrow"
              src="https://assets.ccbp.in/frontend/react-js/right-arrow-img.png"
            />
          </button>
        </div>
      </div>
    )
  }
}

export default ReviewsCarousel
