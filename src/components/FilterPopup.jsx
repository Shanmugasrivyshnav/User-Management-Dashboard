import { useState } from "react";

function FilterPopup({ onApply, onClose }) {
  const [filters, setFilters] = useState({
    department: "",
    firstName: "",
    lastName: "",
  });

  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  const resetFilters = () => {
    const emptyFilters = {
      department: "",
      firstName: "",
      lastName: "",
    };

    setFilters(emptyFilters);
    onApply(emptyFilters);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Filter Users</h2>

        <label>Department</label>

        <select
          name="department"
          value={filters.department}
          onChange={handleChange}
        >
          <option value="">All</option>
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Marketing">Marketing</option>
        </select>

        <label>First Name</label>

        <input
          type="text"
          name="firstName"
          value={filters.firstName}
          onChange={handleChange}
        />

        <label>Last Name</label>

        <input
          type="text"
          name="lastName"
          value={filters.lastName}
          onChange={handleChange}
        />

        <button
          className="btn btn-primary"
          onClick={() => {
            onApply(filters);
            onClose();
          }}
        >
          Apply
        </button>

        <button
          className="btn btn-secondary"
          style={{ marginLeft: "10px" }}
          onClick={resetFilters}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default FilterPopup;
