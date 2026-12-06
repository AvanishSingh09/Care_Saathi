import { ExportButton, AddButton } from "./CommonControl";
import { cn } from "@/lib/utils";

function CommonPageHeader({
  title,
  Icon,
  description,
  onExport,
  onAdd,
  addLabel,
  actions,
  variant = "default"
}) {
  return (    
   <div
  className={cn(
    `page-header page-header--${variant}`,
    "flex w-full items-center justify-between",
    "rounded-lg border border-slate-800",
    "bg-[#0f293a] px-5 py-4 mb-4"
  )}
>
      <div className="page-title">
        {Icon && <Icon size={22} />}
        <div className="page-title-content">
          <div className="page-title-text">
            {title}
          </div>

          {description && (
            <p className="page-description">
              {description}
            </p>
          )}

        </div>
      </div>

      <div className="header-actions">  
        {onExport && (
          <ExportButton onClick={onExport} />
        )}

        {onAdd && (
          <AddButton
            onClick={onAdd}
            label={addLabel}
          />
        )}

        {actions}

      </div>
    </div>
  );
}

export default CommonPageHeader;
