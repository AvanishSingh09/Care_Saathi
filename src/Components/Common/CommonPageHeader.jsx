import { ExportButton, AddButton } from "./CommonControl";

function CommonPageHeader({
  title,
  Icon,
  onExport,
  onAdd,
  addLabel
}) {
  return (
    <div className="page-header">

      <div className="page-title">
        <Icon size={22} />
        {title}
      </div>

      <div className="header-actions">

        <ExportButton
          onClick={onExport}
        />

        <AddButton
          onClick={onAdd}
          label={addLabel}
        />

      </div>

    </div>
  );
}

export default CommonPageHeader;