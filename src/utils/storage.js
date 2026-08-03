/**
 * LocalStorage wrapper with error handling, JSON serialization, and export/import functionality.
 */

const STORAGE_PREFIX = 'taskpulse_';

export const getStorageItem = (key, fallbackValue) => {
  try {
    const item = window.localStorage.getItem(`${STORAGE_PREFIX}${key}`);
    return item ? JSON.parse(item) : fallbackValue;
  } catch (error) {
    console.error(`Error reading key "${key}" from localStorage:`, error);
    return fallbackValue;
  }
};

export const setStorageItem = (key, value) => {
  try {
    window.localStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(value));
  } catch (error) {
    console.error(`Error saving key "${key}" to localStorage:`, error);
  }
};

// Exports tasks array as a downloadable JSON backup file
export const exportTasksToJSON = (tasks) => {
  try {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(tasks, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `taskpulse_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    return true;
  } catch (error) {
    console.error("Export tasks failed:", error);
    return false;
  }
};

// Validates imported JSON payload structure
export const validateTaskSchema = (data) => {
  if (!Array.isArray(data)) return false;
  return data.every(task => 
    typeof task === 'object' &&
    task !== null &&
    typeof task.id === 'string' &&
    typeof task.title === 'string' &&
    typeof task.completed === 'boolean'
  );
};
