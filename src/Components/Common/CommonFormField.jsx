function CommonInput({
  label,
  value,
  onChange,
  inputRef,
  placeholder,
  maxLength,
  required = false,
  autoFocus = false,
  uppercase = false,
  lettersOnly = false,
  allowSpaces = false,
  onKeyDown
}) {

  function handleChange(e) {

    let val = e.target.value;

    if (lettersOnly) {
       val = allowSpaces
      ? val.replace(/[^a-zA-Z ]/g, "")
      : val.replace(/[^a-zA-Z]/g, "");
    }

    if (uppercase) {
      val = val.toUpperCase();
    }

    onChange(val);
  }

  return (
    <div className="form-group">

      <label className="form-label">
        {label}
        {required && <span>*</span>}
      </label>

      <input
        ref={inputRef}
        autoFocus={autoFocus}
        className="form-input"
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        maxLength={maxLength}
        onKeyDown={onKeyDown}
        aria-required={required}
      />

    </div>
  );
}


function CommonToggle({
  label,
  checked,
  onChange,
  inputRef
}) {
  return (
    <div className="form-group">

      <label className="form-label">
        {label}
      </label>

      <div className="toggle-wrap">

        <label className="toggle">

          <input
            ref={inputRef}
            type="checkbox"
            checked={checked}
            onChange={e => onChange(e.target.checked)}
            aria-label={label}
          />

          <span className="toggle-slider" />

        </label>

      </div>

    </div>
  );
}


function CommonFormSelect({
  label,
  value,
  options,
  onChange,
  required = false,
  inputRef,
  onKeyDown,
  autoFocus = false
}) {
  return (
    <div className="form-group">

      <label className="form-label">
        {label}
        {required && <span>*</span>}
      </label>

      <select
        autoFocus={autoFocus}
        ref={inputRef}
        className="form-input"
        value={value}
        onChange={e => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        aria-required={required}
      >

        <option value="">
          Select {label}
        </option>

        {options.map(option => (
          <option
            key={option.value}
            value={option.value}
          >
            {option.label}
          </option>
        ))}

      </select>

    </div>
  );
}

export {
  CommonInput,
  CommonToggle,
  CommonFormSelect
};