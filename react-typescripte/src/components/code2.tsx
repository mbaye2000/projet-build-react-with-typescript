import React, { Component } from "react";

interface CountState {
  count: number;
}

class Counter extends Component<{}, CountState> {
  state: CountState = {
    count: 0,
  };
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <p> Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}
export default Counter;
