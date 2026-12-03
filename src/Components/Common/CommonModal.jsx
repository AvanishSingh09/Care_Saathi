function CommonModal({
  title,
  Icon,
  children,
  onClose,
  onSubmit,
  onReset,
  submitLabel
}) {
  return (
    <div
      className="modal-backdrop"
      onClick={e =>
        e.target === e.currentTarget && onClose()
      }
    >
      <div className="modal">

        <div className="modal-header">

          <span className="modal-title">
            {Icon && <Icon />} {title}
          </span>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
          >
            ×
          </button>

        </div>

        <form onSubmit={onSubmit}>

          <div className="modal-body">
            {children}
          </div>

          <div className="modal-footer">

            <button
              type="button"
              className="btn btn-secondary"
              onClick={onReset}
            >
              Reset
            </button>

            <button
              type="submit"
              className="btn btn-primary"
            >
              {submitLabel}
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default CommonModal;