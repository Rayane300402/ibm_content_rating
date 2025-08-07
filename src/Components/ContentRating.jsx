/* eslint-disable no-unused-vars */

import React, { Component } from "react";
import "./ContentRating.css";

class ContentRating extends Component {
  constructor() {
    super();
    this.state = {
      likes: 0,
      dislikes: 0,
      totalRatings: 0,
      handleLike: () => {
        this.setState({ likes: this.state.likes + 1 });
        this.state.handleTotalRatings();
      },
      handleDislike: () => {
        this.setState({ dislikes: this.state.dislikes + 1 });
        this.state.handleTotalRatings();
      },
      handleTotalRatings: () =>
        this.setState({ totalRatings: this.state.likes + this.state.dislikes }),
    };
  }
  render() {
    return (
      <>
        <h1 style={{ textAlign: "center" }}>React is a <span style={{ color: "blue" }}>JavaScript library</span> for building user interfaces.</h1>
        <div className="content-rating">
          <p>{/* Add text here */}</p>
          <div className="rating-buttons">
            <button
              className="like-button"
              onClick={() => this.state.handleLike()}
            >
              👍 {this.state.likes}
            </button>
            <button
              className="dislike-button"
              onClick={() => this.state.handleDislike()}
            >
              👎 {this.state.dislikes}
            </button>
          </div>
          <div className="total-rating">
            <p>Total Ratings: {this.state.totalRatings}</p>
          </div>
        </div>
      </>
    );
  }
}

export default ContentRating;
