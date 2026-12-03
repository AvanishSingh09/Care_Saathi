import {
  SortIcon,
  EditIcon,
  TrashIcon
} from "./CommonIcons";
function CommonTable({
  COLS,
  pageRows,
  sortKey,
  sortDir,
  handleSort,
  handleEdit,
  handleDelete,
}) {
  return (
    <div className="table-wrap">
      <table>

        <thead>
          <tr>
            <th style={{ width: 90 }}>ACTION</th>

            {COLS.map(c => (
              <th
                key={c.key}
                className="sortable"
                onClick={() => handleSort(c.key)}
              >
                {c.label}

                <SortIcon
                  col={c.key}
                  sortKey={sortKey}
                  sortDir={sortDir}
                />

              </th>
            ))}
          </tr>
        </thead>

        <tbody>

          {pageRows.length === 0 ? (

            <tr className="empty-row">
              <td colSpan={COLS.length + 1}>
                No records found.
              </td>
            </tr>

          ) : (

            pageRows.map(row => (
              <tr key={row.id}>

                {/* Action Column */}

                <td>
                  <div className="action-cell">

                    <button
                      className="icon-btn edit"
                      title="Edit"
                      onClick={() => handleEdit(row)}
                    >
                      <EditIcon />
                    </button>

                    <button
                      className="icon-btn del"
                      title="Delete"
                      onClick={() => handleDelete(row.id)}
                    >
                      <TrashIcon />
                    </button>

                  </div>
                </td>

                {/* Dynamic Columns */}

                {COLS.map(c => (
                  <td
                    key={c.key}
                    className={c.className || ''}
                  >

                    {c.render
                      ? c.render(row)
                      : String(row[c.key] ?? '')}

                  </td>
                ))}

              </tr>
            ))

          )}

        </tbody>

      </table>
    </div>
  );
}

export {CommonTable};