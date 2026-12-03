import Swal from "sweetalert2";

const Toast = Swal.mixin({
  toast: true,
  position: "top-end",
  showConfirmButton: false,
  timer: 2500,
  timerProgressBar: true,

  didOpen: toast => {
    toast.addEventListener("mouseenter", Swal.stopTimer);
    toast.addEventListener("mouseleave", Swal.resumeTimer);
  }
});


function showSuccess(message) {
  return Toast.fire({
    icon: "success",
    title: message
  });
}


function showError(message) {
  return Toast.fire({
    icon: "error",
    title: message
  });
}


function showWarning(message) {
  return Swal.fire({
    icon: "warning",
    title: message,
    confirmButtonText: "OK"
  });
}


function confirmDelete(entity, name) {
  return Swal.fire({
    title: `Delete ${entity}?`,
    text: `Are you sure you want to delete "${name}"? This action cannot be undone.`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#ef4444",
    cancelButtonColor: "#64748b",
    confirmButtonText: "Yes, Delete",
    cancelButtonText: "Cancel"
  });
}


export {
  showSuccess,
  showError,
  showWarning,
  confirmDelete,
  Toast
};