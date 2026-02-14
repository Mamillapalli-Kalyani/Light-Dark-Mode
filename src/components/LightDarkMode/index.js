// Write your code here
import {Component} from 'react'

import './index.css'

class LightDarkMode extends Component {
  state = {click: true}

  onAction = () => {
    this.setState(prevState => ({click: !prevState.click}))
  }

  render() {
    const {click} = this.state
    const modeClassName = click ? 'card' : 'card1'
    return (
      <div className="bg-container">
        <div className={modeClassName}>
          <h1 className="desc">Click To Change Mode</h1>
          <button className="button" type="button" onClick={this.onAction}>
            {click ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>
      </div>
    )
  }
}

export default LightDarkMode
