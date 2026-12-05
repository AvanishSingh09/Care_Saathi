import {
  SortIcon,
  EditIcon,
  TrashIcon
} from "./CommonIcons";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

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
      <Table>
        <TableHeader>
          <TableRow className="bg-[#0f293a] hover:bg-[#0f293a] border-b border-slate-800">
            <TableHead className="w-24 px-4 py-3 text-xs font-semibold tracking-wider text-slate-100 uppercase">
              ACTION
            </TableHead>

            {COLS.map(c => (
              <TableHead
                key={c.key}
                className="sortable px-4 py-3 text-xs font-semibold tracking-wider text-slate-100 uppercase hover:bg-[#16384f] transition-colors"
                onClick={() => handleSort(c.key)}
              >
                <span className="inline-flex items-center gap-1.5">
                  {c.label}
                  <SortIcon
                    col={c.key}
                    sortKey={sortKey}
                    sortDir={sortDir}
                  />
                </span>
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>

        <TableBody>
          {pageRows.length === 0 ? (
            <TableRow className="empty-row hover:bg-transparent">
              <TableCell
                colSpan={COLS.length + 1}
                className="py-12 text-center text-sm text-slate-400"
              >
                No records found.
              </TableCell>
            </TableRow>
          ) : (
            pageRows.map(row => (
              <TableRow
                key={row.id}
                className="border-b border-slate-100 hover:bg-slate-50/80 transition-colors"
              >
                {/* Action Column */}
                <TableCell className="px-4 py-2.5">
                  <div className="action-cell">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      className="size-8 rounded-lg text-teal-600 hover:bg-teal-50 hover:text-teal-700"
                      title="Edit"
                      onClick={() => handleEdit(row)}
                    >
                      <EditIcon />
                    </Button>

                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      className="size-8 rounded-lg text-red-500 hover:bg-red-50 hover:text-red-600"
                      title="Delete"
                      onClick={() => handleDelete(row.id)}
                    >
                      <TrashIcon />
                    </Button>
                  </div>
                </TableCell>

                {/* Dynamic Columns */}
                {COLS.map(c => (
                  <TableCell
                    key={c.key}
                    className={`px-4 py-2.5 text-sm text-slate-700 ${c.className || ''}`}
                  >
                    {c.render ? (
                      c.render(row)
                    ) : typeof row[c.key] === "boolean" ? (
                      row[c.key] ? (
                        <Badge
                          variant="secondary"
                          className="gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700"
                        >
                          <span className="size-1.5 rounded-full bg-emerald-500" />
                          Active
                        </Badge>
                      ) : (
                        <Badge
                          variant="destructive"
                          className="gap-1.5 rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-700"
                        >
                          <span className="size-1.5 rounded-full bg-red-500" />
                          Inactive
                        </Badge>
                      )
                    ) : c.key === "name" ? (
                      <span className="font-semibold text-teal-700">
                        {String(row[c.key] ?? '')}
                      </span>
                    ) : (
                      String(row[c.key] ?? '')
                    )}
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}

export { CommonTable };
