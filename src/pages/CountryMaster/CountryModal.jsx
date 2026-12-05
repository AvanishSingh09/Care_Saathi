import { useState, useEffect, useRef } from 'react';
import { todayStr } from '../../utils/storage';
import Swal from "sweetalert2";
import {
  FiGlobe as GlobeIcon,FiEdit as EditIcon,FiTrash2 as DeleteIcon
} from 'react-icons/fi';
import CommonModal from "../../Components/Common/CommonModal";
import { CommonInput,CommonToggle} from "../../Components/Common/CommonFormField";

const EMPTY = { code: '', name: '', active: true };

function CountryModal({ mode, initial, onSave, onClose ,data }) {
  const [form, setForm]     = useState(initial || EMPTY);
  const [errors,setErrors] = useState(null);
  const codeRef = useRef(null);
  const nameRef = useRef(null);
  const togRef = useRef(null);
  useEffect(() => { setForm(initial || EMPTY); setErrors({}); }, [initial]);

  function validate() {
  const code = form.code.trim().toUpperCase();
  const name = form.name.trim().toUpperCase();

  // Country Code required
  if (!code) {
    Swal.fire({
      icon: "warning",
      title: "Validation Error",
      text: "Country Code is required.",
      returnFocus: false,
      didClose: () => {
        codeRef.current?.focus();
      }
    });

    return false;
  }

  // Country Name required
  if (!name) {
    Swal.fire({
      icon: "warning",
      title: "Validation Error",
      text: "Country Name is required.",
      returnFocus: false,
      didClose: () => {
        nameRef.current?.focus();
      }
    });

    return false;
  }

  const excludeId =
    mode === "edit" ? String(initial.id) : null;

  // Duplicate Country Code
  const duplicateCode = data.some(row =>
    String(row.id) !== excludeId &&
    //  row.active === true &&
    row.code.trim().toUpperCase() === code
  );

  if (duplicateCode) {
    Swal.fire({
      icon: "warning",
      title: "Duplicate Record",
      text: "Country Code already exists.",
      returnFocus: false,
      didClose: () => {
        codeRef.current?.focus();
      }
    });

    return false;
  }

  // Duplicate Country Name
  const duplicateName = data.some(row =>
    String(row.id) !== excludeId &&
    //  row.active === true &&
    row.name.trim().toUpperCase() === name
  );

  if (duplicateName) {
    Swal.fire({
      icon: "warning",
      title: "Duplicate Record",
      text: "Country Name already exists.",
      returnFocus: false,
      didClose: () => {
        nameRef.current?.focus();
      }
    });

    return false;
  }

  return true;
}

  function handleSubmit(e) {
  e.preventDefault();

  if (!validate()) {
    return;
  }
  onSave({
    ...form,
    code: form.code.trim().toUpperCase(),
    name: form.name.trim()
  })
}

  function handleReset() {
  setForm({ ...EMPTY });
  setErrors({});
}
  
   function handleFieldChange(field, value) {

      setForm(f => ({
        ...f,
        [field]: value
      }));
    }

    return (
  <CommonModal
    title={mode === "add" ? "Add Country" : "Edit Country"}
    Icon={mode === "add" ? GlobeIcon : EditIcon}
    onClose={onClose}
    onSubmit={handleSubmit}
    onReset={handleReset}
    submitLabel={mode === "add" ? "Add Country" : "Save Changes"}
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
          onChange={val => handleFieldChange("code", val)}

          onKeyDown={e => {
            if (e.key === "Enter") {
              e.preventDefault();
              nameRef.current.focus();
            }
          }}
       />

    {/* Country Name */}

      <CommonInput
        label="Country Name"
        value={form.name}
        inputRef={nameRef}
        placeholder="e.g. India"
        required
        uppercase
        lettersOnly
        onChange={val => handleFieldChange("name", val)}
       
        onKeyDown={e => {
          if (e.key === "Enter") {
            e.preventDefault();
            togRef.current.focus();
          }
        }}
      />

    {/* Active Toggle */}

      <CommonToggle
        label="Active"
        checked={form.active}
        inputRef={togRef}
        onChange={val => handleFieldChange("active", val)}
      />

  </CommonModal>
  );
}

function ConfirmModal({ message, onConfirm, onClose }) {
  return (
    <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal confirm-modal">
        <div className="modal-header">
          <span className="modal-title" style={{ color: '#ef4444' }}>
            <DeleteIcon/> Confirm Delete
          </span>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="confirm-body">{message}</div>
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-danger"    onClick={onConfirm}>Delete</button>
        </div>
      </div>
    </div>
  );
}


export { CountryModal, ConfirmModal };     
export { todayStr };
