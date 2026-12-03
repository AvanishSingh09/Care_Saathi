import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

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
      <Label className="text-xs font-semibold text-slate-700">
        {label}
        {required && <span className="text-red-500">*</span>}
      </Label>

      <Input
        ref={inputRef}
        autoFocus={autoFocus}
        className="h-9 rounded-lg border-slate-200 bg-white text-sm text-slate-800 shadow-xs focus-visible:border-teal-500 focus-visible:ring-teal-500/20"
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
      <Label className="text-xs font-semibold text-slate-700">
        {label}
      </Label>

      <div className="flex items-center gap-3 pt-1">
        <Switch
          ref={inputRef}
          checked={checked}
          onCheckedChange={onChange}
          aria-label={label}
          className="data-checked:bg-teal-600"
        />
        <span
          className={`text-xs font-semibold ${
            checked ? "text-teal-700" : "text-slate-400"
          }`}
        >
          {checked ? "Active" : "Inactive"}
        </span>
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
      <Label className="text-xs font-semibold text-slate-700">
        {label}
        {required && <span className="text-red-500">*</span>}
      </Label>

      <Select
        value={String(value ?? "")}
        onValueChange={val => onChange(val)}
      >
        <SelectTrigger
          ref={inputRef}
          autoFocus={autoFocus}
          onKeyDown={onKeyDown}
          aria-required={required}
          className="h-9 w-full rounded-lg border-slate-200 bg-white text-sm text-slate-800 shadow-xs"
        >
          <SelectValue placeholder={`Select ${label}`} />
        </SelectTrigger>

        <SelectContent className="rounded-xl">
          {options.map(option => (
            <SelectItem
              key={option.value}
              value={String(option.value)}
              className="rounded-lg text-sm"
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export {
  CommonInput,
  CommonToggle,
  CommonFormSelect
};
