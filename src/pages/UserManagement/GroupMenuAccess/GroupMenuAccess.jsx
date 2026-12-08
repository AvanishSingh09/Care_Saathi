import CommonPageHeader from "../../../Components/Common/CommonPageHeader";
import { useState } from "react";
import "./GroupMenuAccess.css";
import {
  MenuAccessIcon,
  GroupIcon,
  LayersIcon
} from "../../../Components/Common/CommonIcons";

import {
  SaveButton
} from "../../../Components/Common/CommonControl";
import sidebarItems from "../../../utils/SideBarItems";
import CommonPageSearch from "@/Components/Common/CommonPageSearch";
import PermissionTable from "./PermissionTable";
import permissionColumns from "./PermissionColumns";
import { usePermissions } from "../../../context/PermissionContext";
import {
  showSuccess,
  showWarning,
  showError
} from "../../../utils/alert";

const groups = [
  { id: 1, name: "Administrator", active: true },
  { id: 2, name: "Doctor", active: true },
  { id: 3, name: "Receptionist", active: true },
  { id: 4, name: "Accountant", active: false }
];


function GroupMenuAccess() {    

  const {
  savedPermissions,
  updateGroupPermissions
} = usePermissions();

  const groupOptions = groups
  .filter(group => group.active)
  .map(group => ({
    value: String(group.id),
    label: group.name
  }));
  
  
  const totalPages = sidebarItems.reduce(
    (total, item) => {
      return total + (
      item.children
        ? item.children.length
        : 1
      );
    },
    0
  );

  function handleSavePermissions() {

  if (!selectedGroup) {
    showWarning("Please select a group.");
    return;
  }

  try {

    updateGroupPermissions(
      selectedGroup,
      groupPermissions[selectedGroup] || {}
    );

    showSuccess("Permissions saved successfully.");

  } catch (error) {

    console.error(error);

    showError("Unable to save permissions.");

  }
}

  function handlePermissionChange(pageId, permissionKey, value) {

  if (!selectedGroup) return;

  setGroupPermissions(prev => ({
    ...prev,

    [selectedGroup]: {
      ...prev[selectedGroup],

      [pageId]: {
        ...prev[selectedGroup]?.[pageId],

        [permissionKey]: value
      }
    }
  }));
}

function handleSelectRow(pageId) {

  if (!selectedGroup) return;

  setGroupPermissions(prev => {

    const currentGroup = prev[selectedGroup] || {};

    const currentPage = currentGroup[pageId] || {};

    const allChecked = permissionColumns.every(
      column => currentPage[column.key] === true
    );

    const updatedPermissions = {};

    permissionColumns.forEach(column => {
      updatedPermissions[column.key] = !allChecked;
    });
    



    return {
      ...prev,
      [selectedGroup]: {
        ...currentGroup,
        [pageId]: updatedPermissions
      }
    };
  });
}

  
  const [selectedGroup, setSelectedGroup] = useState("");
  const [groupPermissions, setGroupPermissions] =
  useState(() => savedPermissions);
  const permissions = groupPermissions[selectedGroup] || {};

  return (
    <div className="group-menu-access">

      <CommonPageHeader
         title="Group Menu Access"
        Icon={MenuAccessIcon}
        description="Configure module permissions and menu access control via checkboxes by security group"
        variant="permission"
        actions={
           <SaveButton
            label="Save Permissions"
            onClick={handleSavePermissions}
            disabled={!selectedGroup}
          />
        }
        />
     <CommonPageSearch
    label="Group Name:"
    Icon={GroupIcon}
    options={groupOptions}
    value={selectedGroup}
    onChange={setSelectedGroup}
    placeholder="-- Select Group Name --"
    actions={
    <div className="configured-pages">
      <LayersIcon size={18} />
      <span>{totalPages} Pages Configured</span>
    </div>
  }
    />
    
    <PermissionTable
  items={sidebarItems}
  permissions={permissions}
  onPermissionChange={handlePermissionChange}
  onSelectRow={handleSelectRow}
  disabled={!selectedGroup}
/>
    
        
    </div>
  );
}

export default GroupMenuAccess;