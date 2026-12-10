import fs from 'node:fs';
import path from 'node:path';

/**
 * Maps a list of modified files in the PR/branch to webui-vue routes to test.
 *
 * @param {string[]} changedFiles - Array of relative file paths changed in PR
 * @param {string} envName - Current env name (e.g., 'ibm', 'intel', or default)
 * @returns {string[]} List of route paths (e.g. ['/overview', '/hardware-status/sensors'])
 */
export function mapFilesToRoutes(changedFiles, envName = 'ibm') {
  const routesToTest = new Set();

  // Known folder to route mappings
  const folderRouteMap = [
    { pattern: /src\/views\/Overview/i, route: '/overview' },
    { pattern: /src\/views\/ProfileSettings/i, route: '/profile-settings' },
    { pattern: /src\/views\/Logs\/EventLogs/i, route: '/logs/event-logs' },
    { pattern: /src\/views\/Logs\/AuditLogs/i, route: '/logs/audit-logs' },
    { pattern: /src\/views\/Logs\/PostCodeLogs/i, route: '/logs/post-code-logs' },
    { pattern: /src\/views\/Logs\/Dumps/i, route: '/logs/dumps' },
    { pattern: /src\/views\/HardwareStatus\/Inventory/i, route: '/hardware-status/inventory' },
    { pattern: /src\/views\/HardwareStatus\/Sensors/i, route: '/hardware-status/sensors' },
    { pattern: /src\/views\/HardwareStatus\/PcieTopology/i, route: '/hardware-status/pcie-topology' },
    { pattern: /src\/views\/HardwareStatus\/ConcurrentMaintenance/i, route: '/hardware-status/concurrent-maintenance' },
    { pattern: /src\/views\/SecurityAndAccess\/Sessions/i, route: '/security-and-access/sessions' },
    { pattern: /src\/views\/SecurityAndAccess\/Ldap/i, route: '/security-and-access/ldap' },
    { pattern: /src\/views\/SecurityAndAccess\/UserManagement/i, route: '/security-and-access/user-management' },
    { pattern: /src\/views\/SecurityAndAccess\/Certificates/i, route: '/security-and-access/certificates' },
    { pattern: /src\/views\/SecurityAndAccess\/Policies/i, route: '/security-and-access/policies' },
    { pattern: /src\/views\/Operations\/ServerPowerOperations/i, route: '/operations/server-power-operations' },
    { pattern: /src\/views\/Operations\/Firmware/i, route: '/operations/firmware' },
    { pattern: /src\/views\/Operations\/RebootBmc/i, route: '/operations/reboot-bmc' },
    { pattern: /src\/views\/Operations\/FactoryReset/i, route: '/operations/factory-reset' },
    { pattern: /src\/views\/Operations\/Kvm/i, route: '/operations/kvm' },
    { pattern: /src\/views\/Operations\/HostConsole/i, route: '/operations/host-console' },
    { pattern: /src\/views\/Operations\/VirtualMedia/i, route: '/operations/virtual-media' },
    { pattern: /src\/views\/Operations\/KeyClear/i, route: '/operations/key-clear' },
    { pattern: /src\/views\/Settings\/DateTime/i, route: '/settings/date-time' },
    { pattern: /src\/views\/Settings\/Network/i, route: '/settings/network' },
    { pattern: /src\/views\/Settings\/PowerRestorePolicy/i, route: '/settings/power-restore-policy' },
    { pattern: /src\/views\/Settings\/SnmpAlerts/i, route: '/settings/snmp-alerts' },
    { pattern: /src\/views\/Settings\/HardwareDeconfiguration/i, route: '/settings/hardware-deconfiguration' },
    { pattern: /src\/views\/ResourceManagement\/Memory/i, route: '/resource-management/memory' },
    { pattern: /src\/views\/ResourceManagement\/Power/i, route: '/resource-management/power' },
    { pattern: /src\/views\/ResourceManagement\/SystemParameters/i, route: '/resource-management/system-parameters' },
    { pattern: /src\/views\/Login/i, route: '/login' },
    { pattern: /src\/views\/ChangePassword/i, route: '/change-password' },
  ];

  for (const file of changedFiles) {
    let matched = false;
    for (const mapping of folderRouteMap) {
      if (mapping.pattern.test(file)) {
        routesToTest.add(mapping.route);
        matched = true;
      }
    }

    // If search or table filtering composables / components changed, test main searchable pages
    if (
      file.includes('useTableFilterComposable') ||
      file.includes('useSearchFilterComposable') ||
      file.includes('Search.vue') ||
      file.includes('TableFilter.vue')
    ) {
      routesToTest.add('/hardware-status/sensors');
      routesToTest.add('/security-and-access/sessions');
      routesToTest.add('/hardware-status/inventory');
      routesToTest.add('/logs/event-logs');
      routesToTest.add('/hardware-status/pcie-topology');
    }

    // If global component, layout, router, or store changed, check core routes
    if (
      file.includes('src/layouts/') ||
      file.includes('src/components/AppNavigation') ||
      file.includes('src/components/AppHeader') ||
      file.includes('src/components/ContextMenu') ||
      file.includes('src/router/') ||
      file.includes('src/store/api.js') ||
      file.includes('src/main.js') ||
      file.includes('src/App.vue')
    ) {
      routesToTest.add('/overview');
      routesToTest.add('/hardware-status/inventory');
      routesToTest.add('/logs/event-logs');
      routesToTest.add('/settings/network');
    }
  }

  // Always ensure at least the Overview page is tested if nothing matched or if empty
  if (routesToTest.size === 0) {
    routesToTest.add('/overview');
  }

  return Array.from(routesToTest);
}
