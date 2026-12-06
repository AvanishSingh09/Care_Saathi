import {
  DashboardIcon,
  OperationIcon,
  UserManagementIcon,
  UserIcon,
  GroupIcon,
  MenuAccessIcon,
  ReportIcon,
  ResetPasswordIcon,
  ChangePasswordIcon,
  MastersIcon,
  GlobeIcon,
  MapIcon,
  BookingIcon,
  ContactLeadsIcon,
  CityIcon,
  DistrictIcon,
  CustomerIcon,
  PaymentIcon,
  PincodeIcon,
  ServiceIcon,
  CarePartnerIcon,
  BookingReportIcon,
  LeadReportIcon,
  SecurityAuditIcon,
  CarePartnerReportIcon
} from "../Components/Common/CommonIcons";

 const sidebarItems = [

  // Dashboard

  {
    id: "dashboard",
    label: "Dashboard",
    icon: DashboardIcon,
    path: "/dashboard"
  },

  // Operation

  {
    id: "operation",
    label: "Operation",
    icon: OperationIcon,

    children: [
      {
        id: "booking",
        label: "Booking",
        path: "/booking",
        icon: BookingIcon
      },
      {
        id: "contact-leads",
        label: "Contact Leads",
        path: "/contact-leads",
        icon: ContactLeadsIcon
      }
    ]
  },

  // User Management

  {
    id: "user-management",
    label: "User Management",
    icon: UserManagementIcon,

    children: [
      {
        id: "user-master",
        label: "User Master",
        path: "/user-master",
        icon: UserIcon
      },
      {
        id: "group-master",
        label: "Group Master",
        path: "/group-master",
        icon: GroupIcon
      },
      {
        id: "group-menu-access",
        label: "Group Menu Access",
        path: "/group-menu-access",
        icon: MenuAccessIcon
      },
      {
        id: "user-log-report",
        label: "User Log Report",
        path: "/user-log-report",
        icon: ReportIcon
      },
      {
        id: "reset-password",
        label: "Reset Password",
        path: "/reset-password",
        icon: ResetPasswordIcon
      },
      {
        id: "change-password",
        label: "Change Password",
        path: "/change-password",
        icon: ChangePasswordIcon
      }
    ]
  },

  // Masters

  {
    id: "masters",
    label: "Masters",
    icon: MastersIcon,

    children: [
      {
        id: "country-master",
        label: "Country Master",
        path: "/country-master",
        icon: GlobeIcon
      },
      {
        id: "state-master",
        label: "State Master",
        path: "/state-master",
        icon: MapIcon
      },
      {
        id: "district-master",
        label: "District Master",
        path: "/district-master",
        icon: DistrictIcon
      },
      {
        id: "city-master",
        label: "City Master",
        path: "/city-master",
        icon: CityIcon
      },
      {
        id: "customer-master",
        label: "Customer Master",
        path: "/customer-master",
        icon: CustomerIcon
      },
      {
        id: "payment-master",
        label: "Payment Master",
        path: "/payment-master",
        icon: PaymentIcon
      },
      {
        id: "pincode-master",
        label: "Pincode Master",
        path: "/pincode-master",
        icon: PincodeIcon
      },
      {
        id: "service-master",
        label: "Service Master",
        path: "/service-master",
        icon: ServiceIcon
      },
      {
        id: "care-partner-management",
        label: "Care Partner Management",
        path: "/care-partner-management",
        icon: CarePartnerIcon
      }
    ]
  },

  // Reports

  {
    id: "reports",
    label: "Reports",
    icon: ReportIcon,

    children: [
      {
        id: "booking-report",
        label: "Booking Report",
        path: "/booking-report",
        icon: BookingReportIcon
      },
      {
        id: "lead-report",
        label: "Lead Report",
        path: "/lead-report",
        icon: LeadReportIcon
      },
      {
        id: "security-audit-report",
        label: "Security and Audit Report",
        path: "/security-audit-report",
        icon: SecurityAuditIcon
      },
      {
        id: "care-partner-report",
        label: "Care Partner Report",
        path: "/care-partner-report",
        icon: CarePartnerReportIcon
      }
    ]
  }
];


export default sidebarItems;