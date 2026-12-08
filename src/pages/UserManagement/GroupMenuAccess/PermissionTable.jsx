import { Fragment } from "react";

import Checkbox from "../../../Components/Common/CheckBox";

import { LayersIcon } from "../../../Components/Common/CommonIcons";

import permissionColumns from "./PermissionColumns";

function PermissionTable({
  items,
  permissions,
  onPermissionChange,
  onSelectRow,
  disabled = false
}) {
  return (
    <div className="permission-table-wrap">

      <table className="permission-table">

        <thead>
          <tr>
            <th>MODULE / MENU ITEM</th>

            {permissionColumns.map(column => (
              <th key={column.key}>
                {column.label}
              </th>
            ))}

            <th>SELECT ROW</th>
          </tr>
        </thead>

        <tbody>

          {items.map(item => {

            const pages = item.children || [item];

            return (
              <Fragment key={item.id}>

                <tr className="permission-module-row">
                  <td colSpan={permissionColumns.length + 2}>

                    <div className="permission-module-title">
                      <LayersIcon size={16} />

                      <span>{item.label}</span>

                      <span className="submenu-count">
                        ({pages.length} pages)
                      </span>
                    </div>

                  </td>
                </tr>

                {pages.map(page => {

                const allChecked = permissionColumns.every(
                    column =>
                    permissions[page.id]?.[column.key] === true
                );

                  return (
                    <tr
                      key={page.id}
                      className="permission-page-row"
                    >

                      <td>
                        <div className="permission-page-name">
                          <span className="permission-dot" />
                          {page.label}
                        </div>
                      </td>

                      {permissionColumns.map(column => (
                        <td key={column.key}>

                          <Checkbox
                            id={`${page.id}-${column.key}`}
                            checked={
                              permissions[page.id]?.[column.key]
                              ?? false
                            }
                            onChange={value =>
                              onPermissionChange(
                                page.id,
                                column.key,
                                value
                              )
                            }
                            disabled={disabled}
                          />

                        </td>
                      ))}

                      <td>
                        <button
                          type="button"
                          className="select-row-btn"
                          disabled={disabled}
                          onClick={() => onSelectRow(page.id)}
                        >
                          {allChecked ? "Clear Row" : "Select Row"}
                        </button>
                      </td>

                    </tr>
                  );
                })}

              </Fragment>
            );
          })}

        </tbody>
      </table>
    </div>
  );
}

export default PermissionTable;