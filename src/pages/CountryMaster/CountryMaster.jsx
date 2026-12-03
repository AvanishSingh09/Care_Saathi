import { useState, useMemo } from 'react';
import { loadData, saveData, nextId, todayStr } from '../../utils/storage';
import { exportToExcel } from '../../utils/export';
import { CountryModal } from './CountryModal';
import { GlobeIcon,EditIcon,TrashIcon,SortIcon} from "../../Components/Common/CommonIcons";
import { useDebounce } from 'use-debounce';
import CommonPagination from '../../Components/Common/CommonPagination';
import { CommonTable } from '../../Components/Common/Table';
import CommonSearch from '../../Components/Common/CommonSearch';
import { CommonSelect,TotalRecords } from "../../Components/Common/CommonControl";
import CommonPageHeader from '../../Components/Common/CommonPageHeader';
import {
  showSuccess,
  confirmDelete
} from "../../utils/alert";
import { Toast } from '../../utils/alert';

const FILTER_FIELDS = ['All', 'Country Code', 'Country Name'];
const FILTER_TYPES  = ['Contains', 'Starts With', 'Ends With', 'Equals'];
const ROWS_OPTIONS  = [5, 10, 25, 50];

const COLS = [
  { key: 'code',         label: 'COUNTRY CODE'  },
  { key: 'name',         label: 'COUNTRY NAME'  },
  { key: 'active',       label: 'ACTIVE'        },
  { key: 'createdDate',  label: 'CREATED DATE'  },          
  { key: 'modifiedDate', label: 'MODIFIED DATE' },
];

const SEARCH_FIELDS = {
  'All': ['code', 'name'],
  'Country Code': ['code'],
  'Country Name': ['name']
};

const MATCHERS = {
  'Contains': (value, query) => value.includes(query),
  'Starts With': (value, query) => value.startsWith(query),
  'Ends With': (value, query) => value.endsWith(query),
  'Equals': (value, query) => value === query
};

export default function CountryMaster() {
  const [data,       setData]       = useState(() => loadData());
  const [search,     setSearch]     = useState('');
  const [filterField,setFilterField]= useState('All');
  const [debouncedSearch] = useDebounce(search, 400);
  const [filterType, setFilterType] = useState('Contains');
  const [sortKey,    setSortKey]    = useState('');
  const [sortDir,    setSortDir]    = useState('asc');
  const [page,       setPage]       = useState(1);
  const [rowsPerPage,setRowsPerPage]= useState(10);
  const [modal,      setModal]      = useState(null); // null | { mode:'add'|'edit', record? }

  /* ── helpers ─────────────────────────────────────── */
  function persist(newData) { setData(newData); saveData(newData); }

  /* ── filtering ───────────────────────────────────── */
  const filtered = useMemo(() => {
  const q = debouncedSearch.trim().toLowerCase();

  if (!q) return data;

  const fields = SEARCH_FIELDS[filterField];
  const match = MATCHERS[filterType];

  return data.filter(row =>
    fields.some(field => {
      const value = String(row[field] ?? '').toLowerCase();
      return match(value, q);
    })
  );
}, [data, debouncedSearch, filterField, filterType]);

  /* ── sorting ─────────────────────────────────────── */
  const sorted = useMemo(() => {
    if (!sortKey) return filtered;
    return [...filtered].sort((a, b) => {
      let va = a[sortKey] ?? '';
      let vb = b[sortKey] ?? '';
      if (typeof va === 'boolean') { va = va ? 1 : 0; vb = vb ? 1 : 0; }
      else { va = String(va).toLowerCase(); vb = String(vb).toLowerCase(); }
      if (va < vb) return sortDir === 'asc' ? -1 : 1;
      if (va > vb) return sortDir === 'asc' ?  1 : -1;
      return 0;
    });
  }, [filtered, sortKey, sortDir]);

  /* ── pagination ──────────────────────────────────── */
    const totalPages = Math.ceil(
      sorted.length / rowsPerPage
    );

    const safePage = Math.max(
      1,
      Math.min(page, totalPages)
    );

    const startIndex = (safePage - 1) * rowsPerPage;

    const pageRows = sorted.slice(
      startIndex,
      startIndex + rowsPerPage
    );

  function handleSearch(val) { setSearch(val); setPage(1); }

  function handleRowsChange(val) { setRowsPerPage(Number(val)); setPage(1); }

  function handleSort(key) {
  if (sortKey === key) {
    setSortDir(prev => prev === 'asc' ? 'desc' : 'asc');
  } else {
    setSortKey(key);
    setSortDir('asc');
  }
}
  /* ── CRUD ────────────────────────────────────────── */
  function handleAdd() { setModal({ mode: 'add' }); }

  function handleEdit(record) { setModal({ mode: 'edit', record }); }

  //////delete
  async function handleDelete(id) {

  const record = data.find(r => r.id === id);

  if (!record) return;

  const result = await confirmDelete("Country", record.name);

  if (result.isConfirmed) {

    persist(data.filter(r => r.id !== id));

    setPage(1);

    showSuccess(`"${record.name}" deleted successfully!`);
  }
}
   
  function handleSave(form) {
    const today = todayStr();
    if (modal.mode === 'add') {
      const newRow = {
        ...form,
        id: nextId(data),
        createdDate:  today,
        modifiedDate: '-',
      };
      persist([newRow, ...data]);
      showSuccess(`"${form.name}" saved successfully!`);
    } else {
      persist(data.map(r =>
        r.id === modal.record.id
          ? { ...r, ...form, modifiedDate: today }
          : r
      ));
      Toast.fire({ icon: 'success', title: `"${form.name}" updated successfully!` });
    }
    setModal(null);
  }


  /* ── render ──────────────────────────────────────── */
  return (
    <>
      {/* Page header */}
      <CommonPageHeader
        title="Country Master"
        Icon={GlobeIcon}
        onExport={() => exportToExcel(sorted)}
        onAdd={handleAdd}
        addLabel="Add Country"
      />
      {/* Card */}
       <div className="card">

  {/* Toolbar */}
  <div className="toolbar">

    <TotalRecords total={filtered.length} />

    <div className="toolbar-right">

      <CommonSelect
        value={filterField}
        options={FILTER_FIELDS}
        onChange={value => {
          setFilterField(value);
          setPage(1);
        }}
      />

      <CommonSelect
        value={filterType}
        options={FILTER_TYPES}
        onChange={value => {
          setFilterType(value);
          setPage(1);
        }}
      />

      <CommonSearch
        value={search}
        onChange={handleSearch}
      />

      <CommonSelect
        value={rowsPerPage}
        options={ROWS_OPTIONS}
        onChange={handleRowsChange}
        className="rows-select"
      />

    </div>
  </div>

  {/* Table */}
      <div className="table-wrap">

        <CommonTable
          COLS={COLS}
          pageRows={pageRows}
          sortKey={sortKey}
          sortDir={sortDir}
          handleSort={handleSort}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
          SortIcon={SortIcon}
          EditIcon={EditIcon}
          TrashIcon={TrashIcon}
        />

      </div>

  {/* Pagination */}
  <div className="pagination-bar">

    <CommonPagination
      align="end"
      page={safePage}
      pageSize={rowsPerPage}
      total={sorted.length}
      setPage={setPage}
      setPageSize={setRowsPerPage}
    />

  </div>

</div>

      {/* Add / Edit Modal */}
      {modal && (
        <CountryModal
          mode={modal.mode}
          initial={modal.record}
          onSave={handleSave}
          data={data}
          onClose={() => setModal(null)}
        />
      )}
    </>
  );
}
