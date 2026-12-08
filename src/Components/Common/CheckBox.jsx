import { Checkbox } from "@/Components/ui/checkbox";

function CheckBox({
  checked = false,
  onChange,
  disabled = false,
  label,
  id,
  className = ""
}) {
  return (
    <div className="common-checkbox">

      <Checkbox
        id={id}
        checked={checked}
        onCheckedChange={value => onChange?.(value === true)}
        disabled={disabled}
        className={className}
        aria-label={label}
      />

      {label && (
        <label htmlFor={id}>
          {label}
        </label>
      )}

    </div>
  );
}

export default CheckBox;