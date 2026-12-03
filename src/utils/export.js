import * as XLSX from 'xlsx';

export function exportToExcel(data, filename = 'CountryMaster') {
  const rows = data.map(r => ({
    'Country Code':  r.code,
    'Country Name':  r.name,
    'Active':        r.active ? 'True' : 'False',
    'Created Date':  r.createdDate,
    'Modified Date': r.modifiedDate,
  }));

  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Countries');

  // Auto column widths
  const cols = Object.keys(rows[0] || {}).map(k => ({ wch: Math.max(k.length, 16) }));
  ws['!cols'] = cols;

  XLSX.writeFile(wb, `${filename}.xlsx`);
}
