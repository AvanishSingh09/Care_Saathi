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

const groups = [
  { id: 1, name: "Administrator", active: true },
  { id: 2, name: "Doctor", active: true },
  { id: 3, name: "Receptionist", active: true },
  { id: 4, name: "Accountant", active: false }
];


function GroupMenuAccess() {    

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

  const [selectedGroup, setSelectedGroup] = useState("");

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
            disabled={true}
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
        
    </div>
  );
}

export default GroupMenuAccess;