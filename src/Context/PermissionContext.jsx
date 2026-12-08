import {
  createContext,
  useContext,
  useState
} from "react";

import {
  loadPermissions,
  savePermissions
} from "../utils/PermissionStorage";

const PermissionContext = createContext(null);

export function PermissionProvider({ children }) {

  const [savedPermissions, setSavedPermissions] =
    useState(loadPermissions);

  const [currentGroup, setCurrentGroup] = useState("");

  function updateGroupPermissions(groupId, permissions) {

    const updatedPermissions = {
      ...savedPermissions,

      [groupId]: permissions
    };

    savePermissions(updatedPermissions);

    setSavedPermissions(updatedPermissions);
  }

  function hasPermission(pageId, permissionKey) {

    if (!currentGroup) return false;

    return (
      savedPermissions[currentGroup]?.[pageId]?.[permissionKey]
      === true
    );
  }

  return (
    <PermissionContext.Provider
      value={{
        savedPermissions,
        currentGroup,
        setCurrentGroup,
        updateGroupPermissions,
        hasPermission
      }}
    >
      {children}
    </PermissionContext.Provider>
  );
}

export function usePermissions() {

  const context = useContext(PermissionContext);

  if (!context) {
    throw new Error(
      "usePermissions must be used inside PermissionProvider"
    );
  }

  return context;
}