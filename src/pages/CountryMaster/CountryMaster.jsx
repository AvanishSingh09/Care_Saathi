import { useState, useMemo, useEffect } from "react";

import { exportToExcel } from "../../utils/export";
import { CountryModal } from "./CountryModal";

import {
  GlobeIcon,
  EditIcon,
  TrashIcon,
  SortIcon
} from "../../Components/Common/CommonIcons";

import { useDebounce } from "use-debounce";

import CommonPagination from "../../Components/Common/CommonPagination";
import { CommonTable } from "../../Components/Common/Table";
import CommonSearch from "../../Components/Common/CommonSearch";

import {
  CommonSelect,
  TotalRecords
} from "../../Components/Common/CommonControl";

import CommonPageHeader from "../../Components/Common/CommonPageHeader";

import {
  showSuccess,
  showWarning,
  confirmDelete,
  Toast
} from "../../utils/alert";

// Country APIs
import {
  getCountries,
  addCountry,
  updateCountry,
  deleteCountry
} from "../../api/CountryApi";


const FILTER_FIELDS = [
  "All",
  "Country Code",
  "Country Name"
];

const FILTER_TYPES = [
  "Contains",
  "Starts With",
  "Ends With",
  "Equals"
];

const ROWS_OPTIONS = [5, 10, 25, 50];

const COLS = [
  { key: "code", label: "COUNTRY CODE" },
  { key: "name", label: "COUNTRY NAME" },
  { key: "active", label: "STATUS" },
  { key: "createdDate", label: "CREATED DATE" },
  { key: "modifiedDate", label: "MODIFIED DATE" }
];

const SEARCH_FIELDS = {
  "All": ["code", "name"],
  "Country Code": ["code"],
  "Country Name": ["name"]
};

const MATCHERS = {
  "Contains": (value, query) => value.includes(query),
  "Starts With": (value, query) => value.startsWith(query),
  "Ends With": (value, query) => value.endsWith(query),
  "Equals": (value, query) => value === query
};


export default function CountryMaster() {

  // State declarations
  const [data, setData] = useState([]);

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");

  const [filterField, setFilterField] = useState("All");

  const [debouncedSearch] = useDebounce(search, 400);

  const [filterType, setFilterType] = useState("Contains");

  const [sortKey, setSortKey] = useState("");

  const [sortDir, setSortDir] = useState("asc");

  const [page, setPage] = useState(1);

  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [modal, setModal] = useState(null);


  /* ── FETCH COUNTRIES ───────────────────── */

  async function fetchCountries() {

    try {

      setLoading(true);

      const response = await getCountries();

      setData(response.data);

    } catch (error) {

      console.error("Country API Error:", error);

      showWarning(
        error.response?.data?.message ||
        "Failed to fetch countries."
      );

    } finally {

      setLoading(false);

    }

  }

  useEffect(() => {

    fetchCountries();

  }, []);


  /* ── FILTERING ─────────────────────────── */

  const filtered = useMemo(() => {

    const q = debouncedSearch.trim().toLowerCase();

    if (!q) return data;

    const fields = SEARCH_FIELDS[filterField];

    const match = MATCHERS[filterType];

    return data.filter(row =>

      fields.some(field => {

        const value = String(
          row[field] ?? ""
        ).toLowerCase();

        return match(value, q);

      })

    );

  }, [
    data,
    debouncedSearch,
    filterField,
    filterType
  ]);


  /* ── SORTING ───────────────────────────── */

  const sorted = useMemo(() => {

    if (!sortKey) return filtered;

    return [...filtered].sort((a, b) => {

      let va = a[sortKey] ?? "";

      let vb = b[sortKey] ?? "";

      if (typeof va === "boolean") {

        va = va ? 1 : 0;
        vb = vb ? 1 : 0;

      } else {

        va = String(va).toLowerCase();
        vb = String(vb).toLowerCase();

      }

      if (va < vb)
        return sortDir === "asc" ? -1 : 1;

      if (va > vb)
        return sortDir === "asc" ? 1 : -1;

      return 0;

    });

  }, [filtered, sortKey, sortDir]);


  /* ── PAGINATION ────────────────────────── */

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


  /* ── SEARCH ────────────────────────────── */

  function handleSearch(val) {

    setSearch(val);

    setPage(1);

  }


  /* ── ROWS CHANGE ───────────────────────── */

  function handleRowsChange(val) {

    setRowsPerPage(Number(val));

    setPage(1);

  }


  /* ── SORT HANDLER ──────────────────────── */

  function handleSort(key) {

    if (sortKey === key) {

      setSortDir(prev =>
        prev === "asc" ? "desc" : "asc"
      );

    } else {

      setSortKey(key);

      setSortDir("asc");

    }

  }


  /* ── ADD COUNTRY ───────────────────────── */

  function handleAdd() {

    if (loading || saving) return;

    setModal({
      mode: "add"
    });

  }


  /* ── EDIT COUNTRY ──────────────────────── */

  function handleEdit(record) {

    if (saving) return;

    setModal({
      mode: "edit",
      record
    });

  }


  /* ── DELETE COUNTRY ────────────────────── */

  async function handleDelete(id) {

    const record = data.find(r => r.id === id);

    if (!record) return;

    const result = await confirmDelete(
      "Country",
      record.name
    );

    if (!result.isConfirmed) return;

    try {

      await deleteCountry(id);

      setData(prev =>
        prev.filter(row => row.id !== id)
      );

      setPage(1);

      showSuccess(
        `"${record.name}" deleted successfully!`
      );

    } catch (error) {

      console.error("Delete Country Error:", error);

      showWarning(
        error.response?.data?.message ||
        "Failed to delete country."
      );

    }

  }


  /* ── SAVE COUNTRY ──────────────────────── */

  async function handleSave(form) {

    if (saving || !modal) return false;

    const isAdd = modal.mode === "add";

    const payload = {
      code: form.code.trim().toUpperCase(),
      name: form.name.trim().toUpperCase(),
      active: form.active
    };

    try {

      setSaving(true);

      if (isAdd) {

        const response = await addCountry(payload);

        setData(prev => [
          response.data,
          ...prev
        ]);

      } else {

        const response = await updateCountry(
          modal.record.id,
          payload
        );

        setData(prev =>
          prev.map(row =>
            row.id === modal.record.id
              ? response.data
              : row
          )
        );

      }

      setPage(1);

      setModal(null);

      if (isAdd) {

        showSuccess(
          `"${payload.name}" saved successfully!`
        );

      } else {

        Toast.fire({
          icon: "success",
          title: `"${payload.name}" updated successfully!`
        });

      }

      return true;

    } catch (error) {

      console.error("Save Country Error:", error);

      const response = error.response?.data;

      const validationMessage = response?.errors
        ? Object.values(response.errors)
            .flat()
            .join("\n")
        : null;

      showWarning(
        validationMessage ||
        response?.message ||
        "Failed to save country."
      );

      return false;

    } finally {

      setSaving(false);

    }

  }


  /* ── RENDER ────────────────────────────── */

  return (

    <>

      <CommonPageHeader
        title="Country Master"
        Icon={GlobeIcon}
        onExport={() => exportToExcel(sorted)}
        onAdd={handleAdd}
        addLabel="Add Country"
      />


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

          {loading ? (

            <div className="p-6 text-center">
              Loading countries...
            </div>

          ) : (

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

          )}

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
          saving={saving}
          onClose={() => {
            if (!saving) setModal(null);
          }}
        />

      )}

    </>

  );

}