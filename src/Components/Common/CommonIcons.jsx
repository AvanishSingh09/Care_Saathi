import {
  // Common CRUD Icons
  FiGlobe as GlobeIcon,
  FiDownload as ExportIcon,
  FiPlus as PlusIcon,
  FiSearch as SearchIcon,
  FiEdit as EditIcon,
  FiTrash2 as TrashIcon,

  // Dashboard
  FiGrid as DashboardIcon,

  // Operation
  FiCalendar as OperationIcon,
  FiClipboard as BookingIcon,
  FiPhoneCall as ContactLeadsIcon,

  // User Management
  FiUsers as UserManagementIcon,
  FiUser as UserIcon,
  FiShield as GroupIcon,
  FiCheckSquare as MenuAccessIcon,
  FiFileText as ReportIcon,
  FiKey as ResetPasswordIcon,
  FiLock as ChangePasswordIcon,

  // Masters
  FiSettings as MastersIcon,
  FiHome as CityIcon,
  FiMap as DistrictIcon,
  FiUserCheck as CustomerIcon,
  FiCreditCard as PaymentIcon,
  FiHash as PincodeIcon,
  FiBriefcase as ServiceIcon,
  FiHeart as CarePartnerIcon,
  FiMapPin as MapIcon,
  FiMap as StateIcon,
  // Reports
  FiBarChart2 as BookingReportIcon,
  FiTrendingUp as LeadReportIcon,
  FiShield as SecurityAuditIcon,
  FiActivity as CarePartnerReportIcon,

  // Additional Common Icons
  FiSave as SaveIcon,
  FiChevronDown as ChevronDownIcon,
  FiChevronRight as ChevronRightIcon,
  FiX as CloseIcon,
  FiLayers as LayersIcon

} from "react-icons/fi";


// Custom Sorting Icon

function SortIcon({ col, sortKey, sortDir }) {
  return (
    <span className="sort-icon">

      <span
        className={`asc ${
          sortKey === col && sortDir === "asc"
            ? "active"
            : ""
        }`}
      />

      <span
        className={`desc ${
          sortKey === col && sortDir === "desc"
            ? "active"
            : ""
        }`}
      />

    </span>
  );
}


// Single Export Block

export {

  // Common CRUD Icons
  ExportIcon,
  PlusIcon,
  SearchIcon,
  EditIcon,
  TrashIcon,
  SortIcon,

  // Dashboard
  DashboardIcon,

  // Operation
  OperationIcon,
  BookingIcon,
  ContactLeadsIcon,

  // User Management
  UserManagementIcon,
  UserIcon,
  GroupIcon,
  MenuAccessIcon,
  ReportIcon,
  ResetPasswordIcon,
  ChangePasswordIcon,

  // Masters
  MastersIcon,
  CityIcon,
  DistrictIcon,
  CustomerIcon,
  PaymentIcon,
  PincodeIcon,
  ServiceIcon,
  CarePartnerIcon,
  GlobeIcon,
  MapIcon,
  StateIcon,
  // Reports
  BookingReportIcon,
  LeadReportIcon,
  SecurityAuditIcon,
  CarePartnerReportIcon,

  // Additional Common Icons
  SaveIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  CloseIcon,
  LayersIcon
};