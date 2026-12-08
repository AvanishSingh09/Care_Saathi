const STORAGE_KEY = "groupPermissions";

export function loadPermissions() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);

    return data ? JSON.parse(data) : {};

  } catch (error) {
    console.error("Error loading permissions:", error);
    return {};
  }
}

export function savePermissions(data) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(data)
  );
}