import CommonSearchSelect from "./CommonSearchSelect";

function CommonPageSearch({
  label,
  Icon,
  options = [],
  value,
  onChange,
  placeholder = "Select...",
  actions
}) {
  return (
    <div className="common-page-search">

      <div className="page-search-left">

        <div className="page-search-label">

          {Icon && <Icon size={18} />}

          <span>{label}</span>

        </div>

        <div className="page-search-input">

          <CommonSearchSelect
            options={options}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
          />

        </div>

      </div>

      <div className="page-search-right">
        {actions}
      </div>

    </div>
  );
}

export default CommonPageSearch;