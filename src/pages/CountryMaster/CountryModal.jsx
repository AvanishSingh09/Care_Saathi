import { useState, useEffect, useRef } from "react";

import Swal from "sweetalert2";

import {
  FiGlobe as GlobeIcon,
  FiEdit as EditIcon,
  FiTrash2 as DeleteIcon
} from "react-icons/fi";

import CommonModal from "../../Components/Common/CommonModal";

import {
  CommonInput,
  CommonToggle
} from "../../Components/Common/CommonFormField";

const EMPTY = {
  code: "",
  name: "",
  active: true
};


function CountryModal({
  mode,
  initial,
  onSave,
  onClose,
  data,
  saving = false
}) {

  const [form, setForm] = useState(
    () => initial ? { ...initial } : { ...EMPTY }
  );

  // References
  const codeRef = useRef(null);
  const nameRef = useRef(null);
  const togRef = useRef(null);

  // Prevent multiple submissions
  const submittingRef = useRef(false);


  useEffect(() => {

    setForm(initial ? { ...initial } : { ...EMPTY });

  }, [initial]);


  /* ── COMMON VALIDATION WARNING ── */

  async function fieldWarning(
    message,
    ref,
    title = "Validation Error"
  ) {

    await Swal.fire({
      icon: "warning",
      title: title,
      text: message,
      returnFocus: false,
      didClose: () => {
        ref.current?.focus();
      }
    });

    return false;

  }


  /* ── VALIDATION ── */

  async function validate() {

    const code = form.code.trim().toUpperCase();
    const name = form.name.trim().toUpperCase();


    // Country Code required
    if (!code) {

      return fieldWarning(
        "Country Code is required.",
        codeRef
      );

    }


    // Country Code letters only
    if (!/^[A-Z]+$/.test(code)) {

      return fieldWarning(
        "Country Code must contain only letters.",
        codeRef
      );

    }


    // Country Code maximum length
    if (code.length > 3) {

      return fieldWarning(
        "Maximum 3 characters allowed.",
        codeRef
      );

    }


    // Country Name required
    if (!name) {

      return fieldWarning(
        "Country Name is required.",
        nameRef
      );

    }


    // Country Name validation
    if (!/^[A-Z ]+$/.test(name)) {

      return fieldWarning(
        "Country Name must contain only letters and spaces.",
        nameRef
      );

    }


    // Country Name maximum length
    if (name.length > 100) {

      return fieldWarning(
        "Maximum 100 characters allowed.",
        nameRef
      );

    }


    // Exclude current record during editing
    const excludeId =
      mode === "edit" ? String(initial.id) : null;


    // Duplicate Country Code
    const duplicateCode = data.some(row =>

      String(row.id) !== excludeId &&
      row.code.trim().toUpperCase() === code

    );

    if (duplicateCode) {

      return fieldWarning(
        "Country Code already exists.",
        codeRef,
        "Duplicate Record"
      );

    }


    // Duplicate Country Name
    const duplicateName = data.some(row =>

      String(row.id) !== excludeId &&
      row.name.trim().toUpperCase() === name

    );

    if (duplicateName) {

      return fieldWarning(
        "Country Name already exists.",
        nameRef,
        "Duplicate Record"
      );

    }

    return true;

  }


  /* ── SUBMIT FORM ── */

  async function handleSubmit(e) {

    e.preventDefault();

    if (submittingRef.current || saving) return;

    submittingRef.current = true;

    try {

      const isValid = await validate();

      if (!isValid) return;

      await onSave({
        code: form.code.trim().toUpperCase(),
        name: form.name.trim().toUpperCase(),
        active: form.active
      });

    } finally {

      submittingRef.current = false;

    }

  }


  /* ── RESET FORM ── */

  function handleReset() {

    if (saving || submittingRef.current) return;

    setForm({ ...EMPTY });

    codeRef.current?.focus();

  }


  /* ── FIELD CHANGE ── */

  function handleFieldChange(field, value) {

    if (saving || submittingRef.current) return;

    setForm(prev => ({
      ...prev,
      [field]: value
    }));

  }


  /* ── RENDER ── */

  return (

    <CommonModal
      noValidate
      title={mode === "add" ? "Add Country" : "Edit Country"}
      Icon={mode === "add" ? GlobeIcon : EditIcon}
      onClose={() => {
        if (!saving && !submittingRef.current) onClose();
      }}
      onSubmit={handleSubmit}
      onReset={handleReset}
      submitLabel={
        saving
          ? "Saving..."
          : mode === "add"
            ? "Add Country"
            : "Save Changes"
      }
    >

      {/* Country Code */}

      <CommonInput
        label="Country Code"
        value={form.code}
        inputRef={codeRef}
        placeholder="e.g. IN"
        maxLength={3}
        required
        autoFocus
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


      {/* Country Name */}

      <CommonInput
        label="Country Name"
        value={form.name}
        inputRef={nameRef}
        placeholder="e.g. India"
        maxLength={100}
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


      {/* Active Toggle */}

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


/* ── CONFIRM DELETE MODAL ── */

function ConfirmModal({
  message,
  onConfirm,
  onClose
}) {

  return (

    <div
      className="modal-backdrop"
      onClick={e =>
        e.target === e.currentTarget && onClose()
      }
    >

      <div className="modal confirm-modal">

        <div className="modal-header">

          <span
            className="modal-title"
            style={{ color: "#ef4444" }}
          >
            <DeleteIcon /> Confirm Delete
          </span>

          <button
            className="modal-close"
            onClick={onClose}
          >
            ×
          </button>

        </div>

        <div className="confirm-body">
          {message}
        </div>

        <div className="modal-footer">

          <button
            className="btn btn-secondary"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            className="btn btn-danger"
            onClick={onConfirm}
          >
            Delete
          </button>

        </div>

      </div>

    </div>

  );

}

export { CountryModal, ConfirmModal };