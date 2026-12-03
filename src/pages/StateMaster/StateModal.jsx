
import { useState, useRef } from "react";

import CommonModal from "../../Components/Common/CommonModal";

import CommonSearchSelect
  from "../../Components/Common/CommonSearchSelect";


import {
  StateIcon,
  EditIcon
} from "../../Components/Common/CommonIcons";

import {
  showWarning
} from "../../utils/alert";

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

  const countryRef = useRef(null);
  const codeRef = useRef(null);
  const nameRef = useRef(null);
  const togRef = useRef(null);

  const countryOptions = countries
    .filter(c => c.active === true)
    .map(country => ({
    value: country.id,
    label: country.name
  }));

  function handleFieldChange(field, value) {
    setForm(f => ({
      ...f,
      [field]: value
    }));
  }

  function handleReset() {
    setForm({ ...EMPTY });
    countryRef.current?.focus();
  }

  async function validate() {

    if (form.countryId === "") {
      return showWarning(
        "Please select a Country",
        countryRef
      );
    }

    if (!countries.some(c => 
      String(c.id) === String(form.countryId) &&
      c.active === true
    )) {
      return showWarning(
        "Please select a valid Country",
        countryRef
      );
    }

    if (!form.code.trim()) {
      return showWarning(
        "State Code is required",
        codeRef
      );
    }

    if (!/^[A-Z]+$/.test(form.code)) {
      return showWarning(
        "State Code must contain only letters",
        codeRef
      );
    }

    if (form.code.length > 3) {
      return showWarning(
        "Maximum 3 characters allowed",
        codeRef
      );
    }

    if (!form.name.trim()) {
      return showWarning(
        "State Name is required",
        nameRef
      );
    }

    if (!/^[A-Z ]+$/.test(form.name.trim())) {
      return FieldWarning(
        "State Name must contain only letters and spaces",
        nameRef
      );
    }

    const excludeId =
      mode === "edit" ? initial.id : null;

    const duplicateCode = data.some(row =>
      row.id !== excludeId &&
      row.countryId === form.countryId &&
      row.code.trim().toUpperCase() ===
        form.code.trim().toUpperCase()
    );

    if (duplicateCode) {
      return FieldWarning(
        "State Code already exists in this Country",
        codeRef
      );
    }

    const duplicateName = data.some(row =>
      row.id !== excludeId &&
      row.countryId === form.countryId &&
      row.name.trim().toUpperCase() ===
        form.name.trim().toUpperCase()
    );

    if (duplicateName) {
      return FieldWarning(
        "State Name already exists in this Country",
        nameRef
      );
    }

    return true;
  }

  async function handleSubmit(e) {

    e.preventDefault();

    const isValid = await validate();

    if (!isValid) return;

    onSave({
      countryId: form.countryId,
      code: form.code.trim().toUpperCase(),
      name: form.name.trim().toUpperCase(),
      active: form.active
    });
  }

  return (

    <CommonModal
      title={mode === "add" ? "Add State" : "Edit State"}
      Icon={mode === "add" ? StateIcon : EditIcon}
      onClose={onClose}
      onSubmit={handleSubmit}
      onReset={handleReset}
      submitLabel={
        mode === "add" ? "Add State" : "Save Changes"
      }
    >

   <div className="form-group">
   <label
    htmlFor="country"
    className="form-label"
    >
    Country <span>*</span>
  </label>
      <CommonSearchSelect
        id="country"
        value={form.countryId}
        options={countryOptions}
        inputRef={countryRef}
        placeholder="Search Country..."
        onChange={val =>
          handleFieldChange(
            "countryId",
            val === "" ? "" : Number(val)
          )
        }
      />
    </div>

             
            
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

export {StateModal};
