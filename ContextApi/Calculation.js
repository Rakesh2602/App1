import React, {Component, createContext} from 'react';

const ThemeProvider = createContext();
export default class Calculation extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
      final: 0,
      title: 'hellooo',
      addition:this.addition,
      subraction:this.subraction,
      changeColor:this.changeColor,
      toggleColor:'red'
    };
  }
  addition = () => {
    this.setState({count: this.state.count + 1});
  };
  subraction = () => {
    if (this.state.count > 0) {
      this.setState({count: this.state.count - 1});
    } 
  };

  changeColor=()=>{
    this.setState({
      toggleColor:this.state.toggleColor=='red'?'blue':'red'
    })
  }
  render() {
    return (
      <ThemeProvider.Provider value={this.state}>
        {this.props.children}
      </ThemeProvider.Provider>
    );
  }
}
export {Calculation,ThemeProvider};
