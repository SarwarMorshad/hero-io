// Get installed apps from localStorage
const getInstalledApps = () => {
  const getInstalledAppsStr = localStorage.getItem("installedApps");
  if (getInstalledAppsStr) {
    const installedAppsData = JSON.parse(getInstalledAppsStr);
    return installedAppsData;
  } else {
    return [];
  }
};

// Add app to installed list
const addToInstalled = (app) => {
  const installedAppsData = getInstalledApps();
  const isAlreadyInstalled = installedAppsData.some((installedApp) => installedApp.id === app.id);

  if (isAlreadyInstalled) {
    return false; // App already installed
  } else {
    installedAppsData.push(app);
    localStorage.setItem("installedApps", JSON.stringify(installedAppsData));
    return true; // App installed successfully
  }
};

// Check if app is installed
const isAppInstalled = (appId) => {
  const installedAppsData = getInstalledApps();
  return installedAppsData.some((app) => app.id === appId);
};

// Remove app from installed list
const removeFromInstalled = (appId) => {
  const installedAppsData = getInstalledApps();
  const updatedApps = installedAppsData.filter((app) => app.id !== appId);
  localStorage.setItem("installedApps", JSON.stringify(updatedApps));
  return updatedApps;
};

export { getInstalledApps, addToInstalled, isAppInstalled, removeFromInstalled };
