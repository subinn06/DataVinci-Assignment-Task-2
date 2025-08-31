import React, { useState } from "react";

const NestedCheckbox = () => {
  const [checkedItems, setCheckedItems] = useState({
    fruits: { Apple: false, Banana: false, Orange: false },
    vegetables: { Carrot: false, Broccoli: false, Potato: false },
  });

  // Selecting all
  const handleSelectAll = (e) => {
    const checked = e.target.checked;
    setCheckedItems({
      fruits: { Apple: checked, Banana: checked, Orange: checked },
      vegetables: { Carrot: checked, Broccoli: checked, Potato: checked },
    });
  };

  // Parent category toggle
  const handleCategoryChange = (category, checked) => {
    setCheckedItems((prev) => ({
      ...prev,
      [category]: Object.fromEntries(
        Object.keys(prev[category]).map((key) => [key, checked])
      ),
    }));
  };

  // Child item toggle
  const handleItemChange = (category, item, checked) => {
    setCheckedItems((prev) => ({
      ...prev,
      [category]: { ...prev[category], [item]: checked },
    }));
  };

  // Helpers
  const allSelected = (items) => Object.values(items).every((v) => v);
  const noneSelected = (items) => Object.values(items).every((v) => !v);

  // Derived states
  const fruits = checkedItems.fruits;
  const vegetables = checkedItems.vegetables;

  const selectAllChecked =
    allSelected(fruits) && allSelected(vegetables);
  const selectAllIndeterminate =
    (!selectAllChecked && !(
      noneSelected(fruits) && noneSelected(vegetables)
    ));

  const fruitsChecked = allSelected(fruits);
  const fruitsIndeterminate = !fruitsChecked && !noneSelected(fruits);

  const vegetablesChecked = allSelected(vegetables);
  const vegetablesIndeterminate =
    !vegetablesChecked && !noneSelected(vegetables);

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>Nested Checkbox</h1>

      <label>
        <input
          type="checkbox"
          checked={selectAllChecked}
          ref={(el) => el && (el.indeterminate = selectAllIndeterminate)}
          onChange={handleSelectAll}
        />
        Select All
      </label>

      <div style={{ marginTop: "10px" }}>
        <label>
          <input
            type="checkbox"
            checked={fruitsChecked}
            ref={(el) => el && (el.indeterminate = fruitsIndeterminate)}
            onChange={(e) => handleCategoryChange("fruits", e.target.checked)}
          />
          Fruits
        </label>
        <div style={{ marginLeft: "20px" }}>
          {Object.keys(fruits).map((fruit) => (
            <label key={fruit} style={{ display: "block" }}>
              <input
                type="checkbox"
                checked={fruits[fruit]}
                onChange={(e) =>
                  handleItemChange("fruits", fruit, e.target.checked)
                }
              />
              {fruit}
            </label>
          ))}
        </div>
      </div>

      <div style={{ marginTop: "10px" }}>
        <label>
          <input
            type="checkbox"
            checked={vegetablesChecked}
            ref={(el) => el && (el.indeterminate = vegetablesIndeterminate)}
            onChange={(e) =>
              handleCategoryChange("vegetables", e.target.checked)
            }
          />
          Vegetables
        </label>
        <div style={{ marginLeft: "20px" }}>
          {Object.keys(vegetables).map((veg) => (
            <label key={veg} style={{ display: "block" }}>
              <input
                type="checkbox"
                checked={vegetables[veg]}
                onChange={(e) =>
                  handleItemChange("vegetables", veg, e.target.checked)
                }
              />
              {veg}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

export default NestedCheckbox;
