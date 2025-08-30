import React, { Component } from "react";

class FilterCheckboxes extends Component {
  constructor(props) {
    super(props);
    this.state = {
      selected: [], // keep track of checked values
    };
  }

  handleCheckboxChange = (event) => {
    const { value, checked } = event.target;
    this.setState((prevState) => {
      if (checked) {
        // add value
        return { selected: [...prevState.selected, value] };
      } else {
        // remove value
        return { selected: prevState.selected.filter((item) => item !== value) };
      }
    });
  };

  render() {
    const options = ["Active", "Pending", "Completed"]; // example list

    return (
      <div>
        <h3>Filter by Status</h3>
        {options.map((option) => (
          <label key={option} style={{ display: "block", marginBottom: "0.5rem" }}>
            <input
              type="checkbox"
              value={option}
              checked={this.state.selected.includes(option)}
              onChange={this.handleCheckboxChange}
            />
            {option}
          </label>
        ))}

        <div style={{ marginTop: "1rem", fontWeight: "bold" }}>
          Selected: {this.state.selected.join(", ") || "None"}
        </div>
      </div>
    );
  }
}

export default FilterCheckboxes;
