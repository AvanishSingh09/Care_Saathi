import { ExportIcon, PlusIcon } from "./CommonIcons";
function CommonSelect({
  value,
  onChange,
  options,
  className = "filter-select"
}) {
  return (
    <select
      className={className}
      value={value}
      onChange={e => onChange(e.target.value)}
    >
      {options.map(option => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}

function TotalRecords({ total }) {
  return (
    <div className="total-badge">
      <span className="total-dot" />
      Total Records: {total}
    </div>
  );
}

function ExportButton({ onClick }) {
  return (
    <button
      className="btn btn-export"
      onClick={onClick}
    >
      <ExportIcon /> 
      Export
    </button>
  );
}

function AddButton({ onClick, label }) {
  return (
    <button
      className="btn btn-add"
      onClick={onClick}
    >
      <PlusIcon /> {label}
    </button>
  );
}

export {
  CommonSelect,
  TotalRecords,
  ExportButton,
  AddButton
};