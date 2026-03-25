import React, { Component } from 'react';

// Define the shape of the component's state
interface CounterState {
  count: number;
}

// Define the shape of props (none in this case)
interface CounterProps {}

class Counter extends Component<CounterProps, CounterState> {
  // Initialise state with type checking
  state: CounterState = {
    count: 0,
  };

  // Method typed to handle the click event (optional: event type)
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;