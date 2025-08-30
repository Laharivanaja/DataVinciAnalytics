import React, { useRef, useEffect } from "react";

// Helper function to get all leaf labels from a node
const getAllLeafLabels = (node) => {
  if (typeof node === "string") return [node];
  if (!node.children) return [];
  return node.children.flatMap((child) =>
    typeof child === "string" ? [child] : getAllLeafLabels(child)
  );
};

function CheckboxNode({ node, checkedSet, onToggle }) {
  const inputRef = useRef();
  
  // A node can be a string (leaf) or an object (parent)
  const isLeaf = typeof node === "string";
  const label = isLeaf ? node : node.label;
  const children = isLeaf ? null : node.children;

  const leafLabels = isLeaf ? [label] : getAllLeafLabels(node);
  const checkedCount = leafLabels.filter((item) => checkedSet.has(item)).length;
  const totalCount = leafLabels.length;

  const isChecked = checkedCount === totalCount;
  const isIndeterminate = checkedCount > 0 && checkedCount < totalCount;

  // Use useEffect to set the indeterminate property of the checkbox
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = isIndeterminate;
    }
  }, [isIndeterminate]);

  const handleChange = () => {
    onToggle(leafLabels, !isChecked);
  };

  return (
    <div style={{ marginLeft: "20px" }}>
      <label>
        <input
          ref={inputRef}
          type="checkbox"
          checked={isChecked}
          onChange={handleChange}
        />{" "}
        {label}
      </label>
      {children && (
        <div style={{ marginLeft: "20px" }}>
          {children.map((child, index) => (
            <CheckboxNode
              key={index}
              node={child}
              checkedSet={checkedSet}
              onToggle={onToggle}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default CheckboxNode;