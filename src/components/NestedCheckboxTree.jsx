import React, { useState } from "react";

import CheckboxNode from "./ui/CheckboxNode"; // Import the child component

// Define your tree structure here
const TREE_DATA = {
  label: "Select All",
  children: [
    {
      label: "Fruits",
      children: ["Apple", "Banana", "Mango"],
    },
    {
      label: "Vegetables",
      children: ["Carrot", "Potato", "Spinach"],
    },
  ],
};

// Build a flat list of all leaf labels
const getAllLeafLabels = (node) => {
  if (typeof node === "string") return [node];
  if (!node.children) return [];
  return node.children.flatMap((child) =>
    typeof child === "string" ? [child] : getAllLeafLabels(child)
  );
};

const ALL_LEAVES = getAllLeafLabels({ children: TREE_DATA.children });

export default function NestedCheckboxTree() {
  const [checkedSet, setCheckedSet] = useState(new Set());

  const onToggle = (labels, checked) => {
    setCheckedSet((prev) => {
      const next = new Set(prev);
      labels.forEach((label) => {
        if (checked) {
          next.add(label);
        } else {
          next.delete(label);
        }
      });
      return next;
    });
  };

  return (
    <div className="task2-container">
      <h3>Nested Checkbox Tree</h3>
      <CheckboxNode
        node={TREE_DATA}
        checkedSet={checkedSet}
        onToggle={onToggle}
      />
      <div className="selected-options">
        <h4>Selected:</h4>
        <p>
          {ALL_LEAVES.filter((label) => checkedSet.has(label)).join(", ") ||
            "None"}
        </p>
      </div>
    </div>
  );
}