import { useState, useMemo, useEffect } from "react";

import { useDebounce } from "use-debounce";

import {
  showSuccess,
  showWarning,
  confirmDelete
} from "../../utils/alert";

import { StateIcon } from "../../Components/Common/CommonIcons";

import CommonPageHeader from "../../Components/Common/CommonPageHeader";

import CommonSearch from "../../Components/Common/CommonSearch";

import CommonPagination from "../../Components/Common/CommonPagination";

import { CommonTable } from "../../Components/Common/Table";

import {
  CommonSelect,
  TotalRecords
} from "../../Components/Common/CommonControl";

import { StateModal } from "./StateModal";

import { exportToExcel } from "../../utils/export";

import {
  getStates,
  addState,
  updateState,
  deleteState
} from "../../api/StateApi";

import { getCountries } from "../../api/CountryApi";



const FILTER_FIELDS = [
  "All",
  "Country Name",
  "State Code",
  "State Name"
];

const FILTER_TYPES = [
  "Contains",
  "Starts With",
  "Ends With",
  "Equals"
];

const ROWS_OPTIONS = [5, 10, 25, 50];

const COLS = [
  { key: "countryName", label: "COUNTRY NAME" },
  { key: "code", label: "STATE CODE" },
  { key: "name", label: "STATE NAME" },
  { key: "active", label: "STATUS" },
  { key: "createdDate", label: "CREATED DATE" },
  { key: "modifiedDate", label: "MODIFIED DATE" }
];

const SEARCH_FIELDS = {
  "All": ["countryName", "code", "name"],
  "Country Name": ["countryName"],
  "State Code": ["code"],
  "State Name": ["name"]
};

const MATCHERS = {
  "Contains": (value, query) => value.includes(query),
  "Starts With": (value, query) => value.startsWith(query),
  "Ends With": (value, query) => value.endsWith(query),
  "Equals": (value, query) => value === query
};


function StateMaster() {
    
   
const [data, setData] = useState([]);

const [countries, setCountries] = useState([]);

const [loading, setLoading] = useState(false);

const [search, setSearch] = useState("");

const [filterField, setFilterField] = useState("All");

const [filterType, setFilterType] = useState("Contains");

const [debouncedSearch] = useDebounce(search, 400);

const [sortKey, setSortKey] = useState("");

const [sortDir, setSortDir] = useState("asc");

const [page, setPage] = useState(1);

const [rowsPerPage, setRowsPerPage] = useState(10);

const [modal, setModal] = useState(null);


  async function fetchData() {

    try {

      setLoading(true);

      const [stateResponse, countryResponse] =
        await Promise.all([
          getStates(),
          getCountries()
        ]);

      setData(stateResponse.data);
      setCountries(countryResponse.data);
    } catch (error) {

      showWarning(
        error.response?.data?.message ||
        "Failed to fetch records."
      );

    } finally {

      setLoading(false);

    }
  }
  

  useEffect(() => {

    fetchData();

  }, []);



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
  
 const stateRows = data; 
  

function handleAdd() {
   if (loading) return;
  setModal({ mode: "add" });
  }

  function handleEdit(record) {

  const originalRecord = data.find(
    row => row.id === record.id
  );

  if (!originalRecord) return;

  setModal({
    mode: "edit",
    record: originalRecord
  });
}

 ///delete
  async function handleDelete(id) {

  const record = data.find(r => r.id === id);

  if (!record) return;

  const result = await confirmDelete(
    "State",
    record.name
  );

  if (!result.isConfirmed) return;

  try {

    await deleteState(id);

    setData(prev =>
      prev.filter(row => row.id !== id)
    );

    setPage(1);

    showSuccess(
      `"${record.name}" deleted successfully!`
    );

  } catch (error) {

    showWarning(
      error.response?.data?.message ||
      "Failed to delete State."
    );

  }

}

    /*--handle save--*/
 async function handleSave(form) {

  const isAdd = modal.mode === "add";

  const payload = {
    countryId: Number(form.countryId),
    code: form.code.trim().toUpperCase(),
    name: form.name.trim().toUpperCase(),
    active: form.active
  };

  try {

    if (isAdd) {

      const response = await addState(payload);

      setData(prev => [
        response.data,
        ...prev
      ]);

    } else {

      const response = await updateState(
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

    showSuccess(
      `"${form.name}" ${isAdd ? "added" : "updated"} successfully!`
    );

    return true;

  } catch (error) {

    const response = error.response?.data;

    const validationMessage = response?.errors
      ? Object.values(response.errors).flat().join("\n")
      : null;

    showWarning(
      validationMessage ||
      response?.message ||
      "Failed to save State."
    );

    return false;

  }

}

  /* Filtering and searching */
  const filtered = useMemo(() => {

  const q = debouncedSearch.trim().toLowerCase();

  if (!q) return stateRows;

  const fields = SEARCH_FIELDS[filterField];

  const match = MATCHERS[filterType];

  return stateRows.filter(row =>

    fields.some(field => {

      const value = String(
        row[field] ?? ""
      ).toLowerCase();

      return match(value, q);

    })

  );

}, [
  stateRows,
  debouncedSearch,
  filterField,
  filterType
]);

 /* implement sorting */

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
   
  /* pagination */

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
   function handleSearch(val) {

  setSearch(val);

  setPage(1);

}
function handleRowsChange(val) {

  setRowsPerPage(Number(val));

  setPage(1);

}
   return (
  <>

    <CommonPageHeader

      title="State Master"

      Icon={StateIcon}

      onExport={() => exportToExcel(sorted)}

      onAdd={handleAdd}

      addLabel="Add State"

    />


    <div className="card">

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


      <div className="table-wrap">
            
        {loading ? (

          <div className="p-6 text-center">
            Loading records...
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

         />
        )}
      </div>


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


    {modal && (

      <StateModal

        mode={modal.mode}

        initial={modal.record}

        data={data}

        countries={countries}

        onSave={handleSave}

        onClose={() => setModal(null)}

      />

    )}

  </>
);
}
export  {StateMaster};