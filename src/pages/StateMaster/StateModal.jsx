
import { useState, useRef, useMemo } from "react";

import CommonModal from "../../Components/Common/CommonModal";

import CommonSearchSelect from "../../Components/Common/CommonSearchSelect";

import {
  CommonInput,
  CommonToggle
} from "../../Components/Common/CommonFormField";

import {
  StateIcon,
  EditIcon
} from "../../Components/Common/CommonIcons";

import { showWarning } from "../../utils/alert";

const EMPTY = {
  countryId: "",
  code: "",
  name: "",
  active: true
};

function StateModal({
  mode,
  initial,
  data,
  countries,
  onSave,
  onClose
}) {

  const [form, setForm] = useState(
    () => initial ? { ...initial } : { ...EMPTY }
  );

  const [resetKey, setResetKey] = useState(0);

  // References
  const countryRef = useRef(null);
  const codeRef = useRef(null);
  const nameRef = useRef(null);
  const togRef = useRef(null);

  const submittingRef = useRef(false);

  // Only active countries
  const countryOptions = useMemo(() => {

    return countries
      .filter(c => c.active === true)
      .map(country => ({
        value: country.id,
        label: country.name
      }));

  }, [countries]);


  // Update form fields
  function handleFieldChange(field, value) {

    setForm(f => ({
      ...f,
      [field]: value
    }));

  }

  // Reset form
  function handleReset() {

    setForm({ ...EMPTY });

    setResetKey(prev => prev + 1);

  }

  // Display warning and stop validation
  async function fieldWarning(message, ref) {

    await showWarning(message, ref);

    return false;

  }

  // Validation
  async function validate() {

    const code = form.code.trim().toUpperCase();
    const name = form.name.trim().toUpperCase();

    // Country required
    if (!String(form.countryId ?? "").trim()) {

      return fieldWarning(
        "Please select a Country",
        countryRef
      );

    }

    // Valid and active country
    const validCountry = countries.find(c =>
      String(c.id) === String(form.countryId) &&
      c.active === true
    );

    if (!validCountry) {

      return fieldWarning(
        "Please select a valid active Country",
        countryRef
      );

    }

    if (name.length > 100) {
      return fieldWarning(
        "Maximum 100 characters allowed",
        nameRef
      );
    }

    // Check selected country against displayed text
    const displayedCountry = countryRef.current?.value;

    if (
      typeof displayedCountry !== "string" ||
      displayedCountry.trim() !== validCountry.name.trim()
    ) {

      return fieldWarning(
        "Please select a Country from the suggestions",
        countryRef
      );

    }

    // State code required
    if (!code) {

      return fieldWarning(
        "State Code is required",
        codeRef
      );

    }

    // State code letters only
    if (!/^[A-Z]+$/.test(code)) {

      return fieldWarning(
        "State Code must contain only letters",
        codeRef
      );

    }

    // Maximum length
    if (code.length > 3) {

      return fieldWarning(
        "Maximum 3 characters allowed",
        codeRef
      );

    }

    // State name required
    if (!name) {

      return fieldWarning(
        "State Name is required",
        nameRef
      );

    }

    // State name validation
    if (!/^[A-Z ]+$/.test(name)) {

      return fieldWarning(
        "State Name must contain only letters and spaces",
        nameRef
      );

    }

    // Exclude current record during editing
    const excludeId =
      mode === "edit" ? String(initial.id) : null;

    // Duplicate state code
    const duplicateCode = data.some(row =>
      String(row.id) !== excludeId &&
      String(row.countryId) === String(form.countryId) &&
      row.code.trim().toUpperCase() === code
    );

    if (duplicateCode) {

      return fieldWarning(
        "State Code already exists in this Country",
        codeRef
      );

    }

    // Duplicate state name
    const duplicateName = data.some(row =>
      String(row.id) !== excludeId &&
      String(row.countryId) === String(form.countryId) &&
      row.name.trim().toUpperCase() === name
    );

    if (duplicateName) {

      return fieldWarning(
        "State Name already exists in this Country",
        nameRef
      );

    }

    return true;

  }

  // Submit form
 async function handleSubmit(e) {

  e.preventDefault();

  if (submittingRef.current) return;

  submittingRef.current = true;

  try {

    const isValid = await validate();

    if (isValid !== true) return;

    await onSave({
      countryId: Number(form.countryId),
      code: form.code.trim().toUpperCase(),
      name: form.name.trim().toUpperCase(),
      active: form.active
    });

  } finally {

    submittingRef.current = false;

  }

}
  return (

    <CommonModal
      noValidate
      title={mode === "add" ? "Add State" : "Edit State"}
      Icon={mode === "add" ? StateIcon : EditIcon}
      onClose={onClose}
      onSubmit={handleSubmit}
      onReset={handleReset}
      submitLabel={
        mode === "add" ? "Add State" : "Save Changes"
      }
    >

      <CommonSearchSelect
        key={resetKey}
        id="country"
        label="Country"
        required
        autoFocus
        value={form.countryId}
        options={countryOptions}
        inputRef={countryRef}
        placeholder="Search Country..."
        onChange={val =>
          handleFieldChange("countryId", val)
        }
      />

      <CommonInput
        label="State Code"
        value={form.code}
        inputRef={codeRef}
        placeholder="e.g. UP"
        maxLength={3}
        required
        uppercase
        lettersOnly
        onChange={val =>
          handleFieldChange("code", val)
        }
        onKeyDown={e => {

          if (e.key === "Enter") {

            e.preventDefault();

            nameRef.current?.focus();

          }

        }}
      />

      <CommonInput
        label="State Name"
        value={form.name}
        inputRef={nameRef}
        placeholder="e.g. Uttar Pradesh"
        required
        uppercase
        lettersOnly
        allowSpaces
        onChange={val =>
          handleFieldChange("name", val)
        }
        onKeyDown={e => {

          if (e.key === "Enter") {

            e.preventDefault();

            togRef.current?.focus();

          }

        }}
      />

      <CommonToggle
        label="Active"
        checked={form.active}
        inputRef={togRef}
        onChange={val =>
          handleFieldChange("active", val)
        }
      />

    </CommonModal>

  );

}

export { StateModal };
