import {
  FiGlobe as GlobeIcon,
  FiDownload as ExportIcon,
  FiPlus as PlusIcon,
  FiSearch as SearchIcon,
  FiEdit as EditIcon,
  FiTrash2 as TrashIcon,
  FiMapPin as StateIcon,
  FiHome as CityIcon,
  FiMapPin as MapIcon
} from "react-icons/fi";

function SortIcon({ col, sortKey, sortDir }) {
  return (
    <span className="sort-icon">
      <span
        className={`asc ${
          sortKey === col && sortDir === "asc" ? "active" : ""
        }`}
      />
      <span
        className={`desc ${
          sortKey === col && sortDir === "desc" ? "active" : ""
        }`}
      />
    </span>
  );
}

export {
  GlobeIcon,
  StateIcon,
  CityIcon,
  ExportIcon,
  PlusIcon,
  SearchIcon,
  EditIcon,
  TrashIcon,
  SortIcon,
  MapIcon
};