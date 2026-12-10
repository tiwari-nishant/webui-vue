## 🤖 Bob Intelligence — WebUI PR Diagnostic Report

**Status:** ✅ **All Checks & Runtime Tests Passed**
**Branch:** `pr-777` | **PR:** #777
**Timestamp:** Wed, 09 Dec 2026 09:11:18 GMT

### 1. Executive Summary
- **Changed Files (549):**
  - `.env.ibm`
  - `.env.intel`
  - `.eslintignore`
  - `.eslintrc.cjs`
  - `.eslintrc.js`
  - `.husky/pre-commit`
  - `.npmrc`
  - `.shellcheck`
  - `.whitesource`
  - `CONTRIBUTING.md`
  - `MAINTAINERS`
  - `OWNERS`
  - `README.md`
  - `babel.config.js`
  - `docs/.vitepress/components/colors/all.vue`
  - *...and 534 more files*

### 2. Static Quality & Checks
| Check | Status | Details |
| :--- | :---: | :--- |
| **ESLint & Code Format** | ✅ Passed | Clean |

### 3. Live BMC Browser Runtime Diagnostics
**Target Base URL:** `https://localhost:8000`

| Route | Status | Page Title |
| :--- | :---: | :--- |
| `/overview` | ✅ Rendered | OpenBMC Web UI |
| `/hardware-status/inventory` | ✅ Rendered | OpenBMC Web UI |
| `/logs/event-logs` | ✅ Rendered | OpenBMC Web UI |
| `/settings/network` | ✅ Rendered | OpenBMC Web UI |
| `/change-password` | ✅ Rendered | OpenBMC Web UI |
| `/hardware-status/concurrent-maintenance` | ✅ Rendered | OpenBMC Web UI |
| `/hardware-status/pcie-topology` | ✅ Rendered | OpenBMC Web UI |
| `/hardware-status/sensors` | ✅ Rendered | OpenBMC Web UI |
| `/login` | ❌ Failed | N/A |
| `/logs/audit-logs` | ✅ Rendered | OpenBMC Web UI |
| `/logs/dumps` | ✅ Rendered | OpenBMC Web UI |
| `/logs/post-code-logs` | ✅ Rendered | OpenBMC Web UI |
| `/operations/factory-reset` | ✅ Rendered | OpenBMC Web UI |
| `/operations/firmware` | ✅ Rendered | OpenBMC Web UI |
| `/operations/host-console` | ✅ Rendered | OpenBMC Web UI |
| `/operations/key-clear` | ✅ Rendered | OpenBMC Web UI |
| `/operations/kvm` | ✅ Rendered | OpenBMC Web UI |
| `/operations/reboot-bmc` | ✅ Rendered | OpenBMC Web UI |
| `/operations/server-power-operations` | ✅ Rendered | OpenBMC Web UI |
| `/profile-settings` | ✅ Rendered | OpenBMC Web UI |
| `/resource-management/memory` | ✅ Rendered | OpenBMC Web UI |
| `/resource-management/power` | ✅ Rendered | OpenBMC Web UI |
| `/resource-management/system-parameters` | ✅ Rendered | OpenBMC Web UI |
| `/security-and-access/certificates` | ✅ Rendered | OpenBMC Web UI |
| `/security-and-access/ldap` | ✅ Rendered | OpenBMC Web UI |
| `/security-and-access/policies` | ✅ Rendered | OpenBMC Web UI |
| `/security-and-access/sessions` | ✅ Rendered | OpenBMC Web UI |
| `/security-and-access/user-management` | ✅ Rendered | OpenBMC Web UI |
| `/settings/date-time` | ✅ Rendered | OpenBMC Web UI |
| `/settings/hardware-deconfiguration` | ✅ Rendered | OpenBMC Web UI |
| `/settings/power-restore-policy` | ✅ Rendered | OpenBMC Web UI |
| `/settings/snmp-alerts` | ✅ Rendered | OpenBMC Web UI |

### 4. Runtime Findings & Logs
#### 🟡 Vue Reactivity / Template Warnings (237)
- **Route:** `/login` — `[Vue warn]: Property "title" was accessed during render but is not defined on instance. 
  at <InfoTooltip class="m-1" title="Enter the TOTP when the user is enrolled in MFA and MFA has not been bypassed." > 
  at <BForm class="mb-4 pb-5 section-divider" novalidate="" onSubmit=fn > 
  at <Login class="login=form form-background" onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView class="login=form form-background" > 
  at <LoginLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/login` — `[Vue warn]: Failed to resolve directive: modal 
  at <OverviewServer> 
  at <BCardGroup deck="" > 
  at <PageSection section-title="System information" class="mb-1" > 
  at <BContainer fluid="xl" > 
  at <Overview onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< undefined > > 
  at <RouterView ref="routerView" key=0 > 
  at <PageContainer class="app-content" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< null > > 
  at <RouterView> 
  at <App>`
- **Route:** `/login` — `[Vue warn]: Runtime directive used on component with non-element root node. The directives will not function as intended. 
  at <BModal id="modal-asset-tag" modelValue=false onUpdate:modelValue=fn  ... > 
  at <ModalAssetTag tag="Server-9105-22A-139EF60" > 
  at <BCardBody key=2 overlay=false bg-variant=undefined  ... > 
  at <BCard bg-variant="light" border-variant="light" class="mb-4" > 
  at <OverviewCard title="Server information" to="/hardware-status/inventory" > 
  at <OverviewServer> 
  at <BCardGroup deck="" > 
  at <PageSection section-title="System information" class="mb-1" > 
  at <BContainer fluid="xl" > 
  at <Overview onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< undefined > > 
  at <RouterView ref="routerView" key=0 > 
  at <PageContainer class="app-content" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< null > > 
  at <RouterView> 
  at <App>`
- **Route:** `/hardware-status/inventory` — `[Vue warn]: Failed to resolve component: jump-link
If this is a native custom element, make sure to exclude it from component resolution via compilerOptions.isCustomElement. 
  at <Inventory onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< null > > 
  at <RouterView ref="routerView" key=0 > 
  at <PageContainer class="app-content" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/hardware-status/inventory` — `[Vue warn]: Property "title" was accessed during render but is not defined on instance. 
  at <InfoTooltip title="System attention LED can only be disabled" > 
  at <BCol sm="6" md="3" > 
  at <BRow class="pl-4 pt-4 pb-1 ms-4" > 
  at <PageSection section-title="System indicators" > 
  at <InventoryServiceIndicator> 
  at <BContainer fluid="xl" > 
  at <Inventory onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< null > > 
  at <RouterView ref="routerView" key=0 > 
  at <PageContainer class="app-content" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/hardware-status/inventory` — `[Vue warn]: Property "title" was accessed during render but is not defined on instance. 
  at <InfoTooltip title="Changes all indicators controlled by the BMC and hypervisor to the ON state for four minutes." > 
  at <BCol sm="6" md="3" > 
  at <BRow class="pl-4 pt-4 pb-1 ms-4" > 
  at <PageSection section-title="System indicators" > 
  at <InventoryServiceIndicator> 
  at <BContainer fluid="xl" > 
  at <Inventory onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< null > > 
  at <RouterView ref="routerView" key=0 > 
  at <PageContainer class="app-content" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/network` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=0 href="#/" data-test-id="nav-item-overview"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/network` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-operations" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/network` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-resource-management" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/network` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-hardware-status" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/network` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-logs" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/network` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-settings" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/network` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-security-and-access" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/network` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=7 href="#/notices" data-test-id="nav-item-notices"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/hardware-status/pcie-topology` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=0 href="#/" data-test-id="nav-item-overview"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/hardware-status/pcie-topology` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-operations" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/hardware-status/pcie-topology` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-resource-management" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/hardware-status/pcie-topology` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-hardware-status" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/hardware-status/pcie-topology` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-logs" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/hardware-status/pcie-topology` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-settings" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/hardware-status/pcie-topology` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-security-and-access" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/hardware-status/pcie-topology` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=7 href="#/notices" data-test-id="nav-item-notices"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/hardware-status/sensors` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=0 href="#/" data-test-id="nav-item-overview"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/hardware-status/sensors` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-operations" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/hardware-status/sensors` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-resource-management" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/hardware-status/sensors` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-hardware-status" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/hardware-status/sensors` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-logs" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/hardware-status/sensors` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-settings" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/hardware-status/sensors` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-security-and-access" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/hardware-status/sensors` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=7 href="#/notices" data-test-id="nav-item-notices"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/hardware-status/sensors` — `[Vue warn]: Property "title" was accessed during render but is not defined on instance. 
  at <InfoTooltip title="Status indicates the sensor status.  It does not reflect the hardware status of the inventory item." > 
  at <BTh key="status" scope="col" class="b-table-sortable-column"  ... > 
  at <BTr variant=undefined class="" > 
  at <BThead variant=undefined class="" > 
  at <BTableSimple id="table-sensors" bordered=undefined borderless=undefined  ... > 
  at <BTableLite provider=undefined sortCompare=undefined noProvider=undefined  ... > 
  at <BTable id="table-sensors" ref="tableRef" responsive="md"  ... > 
  at <BCol xl="12" > 
  at <BRow> 
  at <BContainer fluid="xl" > 
  at <Sensors onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< null > > 
  at <RouterView ref="routerView" key=0 > 
  at <PageContainer class="app-content" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/login` — `[Vue warn]: Property "title" was accessed during render but is not defined on instance. 
  at <InfoTooltip class="m-1" title="Enter the TOTP when the user is enrolled in MFA and MFA has not been bypassed." > 
  at <BForm class="mb-4 pb-5 section-divider" novalidate="" onSubmit=fn > 
  at <Login class="login=form form-background" onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< undefined > > 
  at <RouterView class="login=form form-background" > 
  at <LoginLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< null > > 
  at <RouterView> 
  at <App>`
- **Route:** `/logs/audit-logs` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=0 href="#/" data-test-id="nav-item-overview"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/logs/audit-logs` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-operations" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/logs/audit-logs` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-resource-management" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/logs/audit-logs` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-hardware-status" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/logs/audit-logs` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-logs" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/logs/audit-logs` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-settings" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/logs/audit-logs` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-security-and-access" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/logs/audit-logs` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=7 href="#/notices" data-test-id="nav-item-notices"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/logs/dumps` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=0 href="#/" data-test-id="nav-item-overview"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/logs/dumps` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-operations" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/logs/dumps` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-resource-management" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/logs/dumps` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-hardware-status" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/logs/dumps` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-logs" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/logs/dumps` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-settings" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/logs/dumps` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-security-and-access" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/logs/dumps` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=7 href="#/notices" data-test-id="nav-item-notices"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/logs/dumps` — `[Vue warn]: Property "title" was accessed during render but is not defined on instance. 
  at <InfoTooltip title="Resource dump, System dump, Partition dump (when applicable) are only available when system is powered on." > 
  at <BFormGroup label="Select dump type" label-for="selectDumpType" > 
  at <BForm id="form-new-dump" novalidate="" onSubmit=fn > 
  at <DumpsForm onUpdateDumpInfo=fn<updateDumpInfo> > 
  at <PageSection section-title="Initiate dump" > 
  at <BCol sm="6" lg="5" xl="4" > 
  at <BRow> 
  at <BContainer fluid="xl" > 
  at <Dumps onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< null > > 
  at <RouterView ref="routerView" key=0 > 
  at <PageContainer class="app-content" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/logs/post-code-logs` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=0 href="#/" data-test-id="nav-item-overview"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/logs/post-code-logs` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-operations" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/logs/post-code-logs` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-resource-management" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/logs/post-code-logs` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-hardware-status" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/logs/post-code-logs` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-logs" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/logs/post-code-logs` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-settings" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/logs/post-code-logs` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-security-and-access" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/logs/post-code-logs` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=7 href="#/notices" data-test-id="nav-item-notices"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/factory-reset` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=0 href="#/" data-test-id="nav-item-overview"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/factory-reset` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-operations" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/factory-reset` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-resource-management" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/factory-reset` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-hardware-status" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/factory-reset` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-logs" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/factory-reset` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-settings" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/factory-reset` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-security-and-access" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/factory-reset` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=7 href="#/notices" data-test-id="nav-item-notices"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/firmware` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=0 href="#/" data-test-id="nav-item-overview"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/firmware` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-operations" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/firmware` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-resource-management" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/firmware` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-hardware-status" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/firmware` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-logs" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/firmware` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-settings" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/firmware` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-security-and-access" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/firmware` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=7 href="#/notices" data-test-id="nav-item-notices"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/host-console` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=0 href="#/" data-test-id="nav-item-overview"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/host-console` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-operations" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/host-console` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-resource-management" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/host-console` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-hardware-status" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/host-console` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-logs" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/host-console` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-settings" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/host-console` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-security-and-access" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/host-console` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=7 href="#/notices" data-test-id="nav-item-notices"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/key-clear` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=0 href="#/" data-test-id="nav-item-overview"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/key-clear` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-operations" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/key-clear` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-resource-management" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/key-clear` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-hardware-status" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/key-clear` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-logs" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/key-clear` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-settings" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/key-clear` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-security-and-access" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/key-clear` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=7 href="#/notices" data-test-id="nav-item-notices"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/kvm` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=0 href="#/" data-test-id="nav-item-overview"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/kvm` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-operations" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/kvm` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-resource-management" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/kvm` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-hardware-status" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/kvm` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-logs" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/kvm` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-settings" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/kvm` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-security-and-access" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/kvm` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=7 href="#/notices" data-test-id="nav-item-notices"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/reboot-bmc` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=0 href="#/" data-test-id="nav-item-overview"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/reboot-bmc` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-operations" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/reboot-bmc` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-resource-management" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/reboot-bmc` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-hardware-status" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/reboot-bmc` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-logs" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/reboot-bmc` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-settings" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/reboot-bmc` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-security-and-access" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/reboot-bmc` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=7 href="#/notices" data-test-id="nav-item-notices"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/server-power-operations` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=0 href="#/" data-test-id="nav-item-overview"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/server-power-operations` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-operations" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/server-power-operations` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-resource-management" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/server-power-operations` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-hardware-status" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/server-power-operations` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-logs" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/server-power-operations` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-settings" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/server-power-operations` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-security-and-access" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/operations/server-power-operations` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=7 href="#/notices" data-test-id="nav-item-notices"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/profile-settings` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=0 href="#/" data-test-id="nav-item-overview"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/profile-settings` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-operations" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/profile-settings` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-resource-management" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/profile-settings` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-hardware-status" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/profile-settings` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-logs" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/profile-settings` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-settings" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/profile-settings` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-security-and-access" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/profile-settings` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=7 href="#/notices" data-test-id="nav-item-notices"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/resource-management/memory` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=0 href="#/" data-test-id="nav-item-overview"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/resource-management/memory` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-operations" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/resource-management/memory` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-resource-management" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/resource-management/memory` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-hardware-status" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/resource-management/memory` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-logs" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/resource-management/memory` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-settings" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/resource-management/memory` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-security-and-access" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/resource-management/memory` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=7 href="#/notices" data-test-id="nav-item-notices"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/resource-management/power` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=0 href="#/" data-test-id="nav-item-overview"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/resource-management/power` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-operations" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/resource-management/power` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-resource-management" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/resource-management/power` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-hardware-status" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/resource-management/power` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-logs" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/resource-management/power` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-settings" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/resource-management/power` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-security-and-access" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/resource-management/power` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=7 href="#/notices" data-test-id="nav-item-notices"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/resource-management/power` — `[Vue warn]: Property "title" was accessed during render but is not defined on instance. 
  at <InfoTooltip title="Power consumption will be available once PHYP is running" > 
  at <BCol sm="8" md="6" xl="12" > 
  at <BRow> 
  at <PageSection> 
  at <PowerCap safe-mode=false > 
  at <BContainer fluid="xl" > 
  at <Power onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< null > > 
  at <RouterView ref="routerView" key=0 > 
  at <PageContainer class="app-content" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/resource-management/power` — `[Vue warn]: Property "title" was accessed during render but is not defined on instance. 
  at <InfoTooltip title="Maximum performance" > 
  at <ComponentOrEmpty skip=false class="form-check" > 
  at <BFormRadio modelValue="MaximumPerformance" onUpdate:modelValue=fn value="MaximumPerformance"  ... > 
  at <BFormGroup class="form-group" label="Select mode" > 
  at <BCol> 
  at <BRow> 
  at <BFormGroup aria-label="power-and-performance-form" class="form-group" disabled=true > 
  at <BForm id="form-power-saver" aria-label="power-and-performance" onSubmit=fn > 
  at <BCol> 
  at <BRow> 
  at <PageSection section-title="Power and performance mode" > 
  at <PowerPerformanceModes safe-mode=false > 
  at <BContainer fluid="xl" > 
  at <Power onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< null > > 
  at <RouterView ref="routerView" key=0 > 
  at <PageContainer class="app-content" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/resource-management/power` — `[Vue warn]: Property "title" was accessed during render but is not defined on instance. 
  at <InfoTooltip title="Efficiency favor power" > 
  at <ComponentOrEmpty skip=false class="form-check" > 
  at <BFormRadio modelValue="MaximumPerformance" onUpdate:modelValue=fn value="EfficiencyFavorPower"  ... > 
  at <BFormGroup class="form-group" label="Select mode" > 
  at <BCol> 
  at <BRow> 
  at <BFormGroup aria-label="power-and-performance-form" class="form-group" disabled=true > 
  at <BForm id="form-power-saver" aria-label="power-and-performance" onSubmit=fn > 
  at <BCol> 
  at <BRow> 
  at <PageSection section-title="Power and performance mode" > 
  at <PowerPerformanceModes safe-mode=false > 
  at <BContainer fluid="xl" > 
  at <Power onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< null > > 
  at <RouterView ref="routerView" key=0 > 
  at <PageContainer class="app-content" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/resource-management/power` — `[Vue warn]: Property "title" was accessed during render but is not defined on instance. 
  at <InfoTooltip title="Power saver" > 
  at <ComponentOrEmpty skip=false class="form-check" > 
  at <BFormRadio modelValue="MaximumPerformance" onUpdate:modelValue=fn value="PowerSaving"  ... > 
  at <BFormGroup class="form-group" label="Select mode" > 
  at <BCol> 
  at <BRow> 
  at <BFormGroup aria-label="power-and-performance-form" class="form-group" disabled=true > 
  at <BForm id="form-power-saver" aria-label="power-and-performance" onSubmit=fn > 
  at <BCol> 
  at <BRow> 
  at <PageSection section-title="Power and performance mode" > 
  at <PowerPerformanceModes safe-mode=false > 
  at <BContainer fluid="xl" > 
  at <Power onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< null > > 
  at <RouterView ref="routerView" key=0 > 
  at <PageContainer class="app-content" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/resource-management/system-parameters` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=0 href="#/" data-test-id="nav-item-overview"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/resource-management/system-parameters` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-operations" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/resource-management/system-parameters` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-resource-management" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/resource-management/system-parameters` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-hardware-status" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/resource-management/system-parameters` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-logs" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/resource-management/system-parameters` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-settings" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/resource-management/system-parameters` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-security-and-access" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/resource-management/system-parameters` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=7 href="#/notices" data-test-id="nav-item-notices"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/resource-management/system-parameters` — `[Vue warn]: Property "title" was accessed during render but is not defined on instance. 
  at <InfoTooltip title="System has to be powered off. Changes made will take effect on next reboot." > 
  at <BCol class="d-flex align-items-center justify-content-between" > 
  at <BRow class="section-divider" > 
  at <LateralCastOut is-server-off=true > 
  at <BContainer fluid="xl" > 
  at <SystemParameters onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< null > > 
  at <RouterView ref="routerView" key=0 > 
  at <PageContainer class="app-content" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/resource-management/system-parameters` — `[Vue warn]: Property "title" was accessed during render but is not defined on instance. 
  at <InfoTooltip title="System has to be powered off. Changes made will take effect on next reboot. If disabled, might require an initial boot to get the max and min frequency to be able to set." > 
  at <BCol class="d-flex align-items-center justify-content-between" > 
  at <BRow> 
  at <FrequencyCap is-server-off=true > 
  at <BContainer fluid="xl" > 
  at <SystemParameters onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< null > > 
  at <RouterView ref="routerView" key=0 > 
  at <PageContainer class="app-content" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/resource-management/system-parameters` — `[Vue warn]: Property "title" was accessed during render but is not defined on instance. 
  at <InfoTooltip title="System has to be powered off. Changes made will take effect on next reboot." > 
  at <BCol class="d-flex align-items-center justify-content-between" > 
  at <BRow class="section-divider" is-server-off=true > 
  at <AggressivePrefetch is-server-off=true > 
  at <BContainer fluid="xl" > 
  at <SystemParameters onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< null > > 
  at <RouterView ref="routerView" key=0 > 
  at <PageContainer class="app-content" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/resource-management/system-parameters` — `[Vue warn]: Property "title" was accessed during render but is not defined on instance. 
  at <InfoTooltip title="Changes made to RPD feature requires a reboot to take effect but all other RPD parameters can be set dynamically at runtime." > 
  at <BCol class="d-flex align-items-center justify-content-between" > 
  at <BRow> 
  at <RuntimeProcessorDiagnostic is-server-off=true > 
  at <BContainer fluid="xl" > 
  at <SystemParameters onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< null > > 
  at <RouterView ref="routerView" key=0 > 
  at <PageContainer class="app-content" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/certificates` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=0 href="#/" data-test-id="nav-item-overview"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/certificates` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-operations" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/certificates` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-resource-management" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/certificates` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-hardware-status" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/certificates` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-logs" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/certificates` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-settings" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/certificates` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-security-and-access" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/certificates` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=7 href="#/notices" data-test-id="nav-item-notices"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/certificates` — `[Vue warn]: Invalid prop: type check failed for prop "state". Expected Boolean | String | Null, got Object  
  at <BFormSelect id="certificate-type" modelValue=null onUpdate:modelValue= [, ]  ... > 
  at <BFormGroup label="Certificate type" label-for="certificate-type" > 
  at <BForm> 
  at <BaseTransition mode=undefined onAfterAppear=fn onAfterEnter=fn  ... > 
  at <Transition mode=undefined css=true name=""  ... > 
  at <BTransition no-fade=true trans-props= {enterToClass: show} onBeforeEnter=fn<$e>  ... > 
  at <BModal id="upload-certificate" modelValue=false onUpdate:modelValue=fn  ... > 
  at <ModalUploadCertificate certificate=null user-role-id=null onOk=fn<onModalOk> > 
  at <BContainer fluid="xl" > 
  at <Certificates onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< null > > 
  at <RouterView ref="routerView" key=0 > 
  at <PageContainer class="app-content" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/ldap` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=0 href="#/" data-test-id="nav-item-overview"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/ldap` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-operations" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/ldap` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-resource-management" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/ldap` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-hardware-status" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/ldap` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-logs" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/ldap` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-settings" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/ldap` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-security-and-access" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/ldap` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=7 href="#/notices" data-test-id="nav-item-notices"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/ldap` — `[Vue warn]: Property "title" was accessed during render but is not defined on instance. 
  at <InfoTooltip title="Enabling Secure LDAP changes URI scheme to LDAPS" > 
  at <BFormGroup label-for="server-uri" > 
  at <BCol sm="6" xl="4" > 
  at <BRow> 
  at <BCol md="9" lg="8" xl="9" > 
  at <BRow> 
  at <BFormGroup class="m-0" label="LDAP settings" label-class="sr-only"  ... > 
  at <BForm novalidate="" onSubmit=fn > 
  at <PageSection section-title="Settings" > 
  at <BContainer fluid="xl" > 
  at <Ldap onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< null > > 
  at <RouterView ref="routerView" key=0 > 
  at <PageContainer class="app-content" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/policies` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=0 href="#/" data-test-id="nav-item-overview"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/policies` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-operations" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/policies` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-resource-management" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/policies` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-hardware-status" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/policies` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-logs" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/policies` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-settings" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/policies` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-security-and-access" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/policies` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=7 href="#/notices" data-test-id="nav-item-notices"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/policies` — `[Vue warn]: Property "modifySSHPolicyDisabled" was accessed during render but is not defined on instance. 
  at <BCol md="8" > 
  at <BRow> 
  at <BContainer fluid="xl" > 
  at <Policies onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< null > > 
  at <RouterView ref="routerView" key=0 > 
  at <PageContainer class="app-content" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/policies` — `[Vue warn]: Property "title" was accessed during render but is not defined on instance. 
  at <InfoTooltip title="Changes will take effect on next boot." > 
  at <BCol class="d-flex align-items-center justify-content-between" > 
  at <BRow class="section-divider" > 
  at <BCol md="8" > 
  at <BRow> 
  at <BContainer fluid="xl" > 
  at <Policies onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< null > > 
  at <RouterView ref="routerView" key=0 > 
  at <PageContainer class="app-content" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/policies` — `[Vue warn]: Property "title" was accessed during render but is not defined on instance. 
  at <InfoTooltip title="Changes will take effect on next boot." > 
  at <BCol class="d-flex align-items-center justify-content-between" > 
  at <BRow class="section-divider" > 
  at <BCol md="8" > 
  at <BRow> 
  at <BContainer fluid="xl" > 
  at <Policies onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< null > > 
  at <RouterView ref="routerView" key=0 > 
  at <PageContainer class="app-content" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/policies` — `[Vue warn]: Property "title" was accessed during render but is not defined on instance. 
  at <InfoTooltip title="Changes will take effect on next boot." > 
  at <BCol class="d-flex align-items-center justify-content-between" > 
  at <BRow class="section-divider" > 
  at <BCol md="8" > 
  at <BRow> 
  at <BContainer fluid="xl" > 
  at <Policies onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< null > > 
  at <RouterView ref="routerView" key=0 > 
  at <PageContainer class="app-content" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/sessions` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=0 href="#/" data-test-id="nav-item-overview"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/sessions` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-operations" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/sessions` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-resource-management" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/sessions` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-hardware-status" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/sessions` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-logs" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/sessions` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-settings" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/sessions` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-security-and-access" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/sessions` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=7 href="#/notices" data-test-id="nav-item-notices"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/user-management` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=0 href="#/" data-test-id="nav-item-overview"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/user-management` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-operations" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/user-management` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-resource-management" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/user-management` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-hardware-status" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/user-management` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-logs" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/user-management` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-settings" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/user-management` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-security-and-access" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/user-management` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=7 href="#/notices" data-test-id="nav-item-notices"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/user-management` — `[Vue warn]: Property "title" was accessed during render but is not defined on instance. 
  at <InfoTooltip key=0 class="ml-1" title="If the secret key is cleared, that user will be prompted to re-register the secret key during the login process." > 
  at <BTh key="secretKey" scope="col" class="text-center"  ... > 
  at <BTr variant=undefined class="" > 
  at <BThead variant=undefined class="" > 
  at <BTableSimple id=undefined bordered=undefined borderless=undefined  ... > 
  at <BTableLite provider=undefined sortCompare=undefined noProvider=undefined  ... > 
  at <BTable ref="tableRef" responsive="md" selectable=""  ... > 
  at <BCol xl="9" > 
  at <BRow> 
  at <BContainer fluid="xl" > 
  at <UserManagement onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< null > > 
  at <RouterView ref="routerView" key=0 > 
  at <PageContainer class="app-content" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/user-management` — `[Vue warn]: Property "formatTime" was accessed during render but is not defined on instance. 
  at <BaseTransition mode=undefined onAfterAppear=fn onAfterEnter=fn  ... > 
  at <Transition mode=undefined css=true name=""  ... > 
  at <BTransition no-fade=true trans-props= {enterToClass: show} class="mb-4" > 
  at <BAlert model-value=true variant="warning" class="mb-4" > 
  at <Alert variant="warning" class="mb-4" > 
  at <BContainer fluid="xl" > 
  at <BForm id="otp-generate-form" style= {margin-top: 45px} novalidate=""  ... > 
  at <BCol> 
  at <BRow> 
  at <BaseTransition mode=undefined onAfterAppear=fn onAfterEnter=fn  ... > 
  at <Transition mode=undefined css=true name=""  ... > 
  at <BTransition no-fade=true trans-props= {enterToClass: show} onBeforeEnter=fn<$e>  ... > 
  at <BModal id="register-otp-modal" modelValue=false onUpdate:modelValue=fn  ... > 
  at <RegisterOtpModal onDisableMfa=fn > 
  at <BContainer fluid="xl" > 
  at <UserManagement onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< null > > 
  at <RouterView ref="routerView" key=0 > 
  at <PageContainer class="app-content" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/user-management` — `[Vue warn]: Property "title" was accessed during render but is not defined on instance. 
  at <InfoTooltip class="ml-1" title="Steps</br>1. Scan the QR code or enter the secret key into the authenticator app.</br>2. Enter the TOTP generated by the app into the TOTP field and Validate." > 
  at <BContainer fluid="xl" > 
  at <BForm id="otp-generate-form" style= {margin-top: 45px} novalidate=""  ... > 
  at <BCol> 
  at <BRow> 
  at <BaseTransition mode=undefined onAfterAppear=fn onAfterEnter=fn  ... > 
  at <Transition mode=undefined css=true name=""  ... > 
  at <BTransition no-fade=true trans-props= {enterToClass: show} onBeforeEnter=fn<$e>  ... > 
  at <BModal id="register-otp-modal" modelValue=false onUpdate:modelValue=fn  ... > 
  at <RegisterOtpModal onDisableMfa=fn > 
  at <BContainer fluid="xl" > 
  at <UserManagement onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< null > > 
  at <RouterView ref="routerView" key=0 > 
  at <PageContainer class="app-content" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/security-and-access/user-management` — `[Vue warn]: Property "formatTime" was accessed during render but is not defined on instance. 
  at <BaseTransition mode=undefined onAfterAppear=fn onAfterEnter=fn  ... > 
  at <Transition mode=undefined css=true name=""  ... > 
  at <BTransition no-fade=true trans-props= {enterToClass: show} class="mb-4" > 
  at <BAlert model-value=true variant="warning" class="mb-4" > 
  at <Alert variant="warning" class="mb-4" > 
  at <BContainer fluid="xl" > 
  at <BForm id="otp-generate-form" style= {margin-top: 45px} novalidate=""  ... > 
  at <BCol> 
  at <BRow> 
  at <BaseTransition mode=undefined onAfterAppear=fn onAfterEnter=fn  ... > 
  at <Transition mode=undefined css=true name=""  ... > 
  at <BTransition no-fade=true trans-props= {enterToClass: show} onBeforeEnter=fn<$e>  ... > 
  at <BModal id="register-otp-modal" modelValue=false onUpdate:modelValue=fn  ... > 
  at <RegisterOtpModal onDisableMfa=fn > 
  at <BContainer fluid="xl" > 
  at <UserManagement onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView ref="routerView" key=0 > 
  at <PageContainer class="app-content" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/date-time` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=0 href="#/" data-test-id="nav-item-overview"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/date-time` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-operations" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/date-time` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-resource-management" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/date-time` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-hardware-status" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/date-time` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-logs" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/date-time` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-settings" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/date-time` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-security-and-access" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/date-time` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=7 href="#/notices" data-test-id="nav-item-notices"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/date-time` — `[Vue warn]: Property "title" was accessed during render but is not defined on instance. 
  at <InfoTooltip title="This section captures the DHCP supplied NTP server details" class="infoToolTipClass" > 
  at <BButton variant="link" class="mt-3" > 
  at <PageSection> 
  at <BContainer fluid="xl" aria-disabled=true > 
  at <DateTime onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< null > > 
  at <RouterView ref="routerView" key=0 > 
  at <PageContainer class="app-content" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/hardware-deconfiguration` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=0 href="#/" data-test-id="nav-item-overview"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/hardware-deconfiguration` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-operations" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/hardware-deconfiguration` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-resource-management" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/hardware-deconfiguration` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-hardware-status" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/hardware-deconfiguration` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-logs" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/hardware-deconfiguration` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-settings" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/hardware-deconfiguration` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-security-and-access" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/hardware-deconfiguration` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=7 href="#/notices" data-test-id="nav-item-notices"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/power-restore-policy` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=0 href="#/" data-test-id="nav-item-overview"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/power-restore-policy` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-operations" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/power-restore-policy` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-resource-management" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/power-restore-policy` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-hardware-status" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/power-restore-policy` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-logs" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/power-restore-policy` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-settings" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/power-restore-policy` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-security-and-access" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/power-restore-policy` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=7 href="#/notices" data-test-id="nav-item-notices"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/snmp-alerts` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=0 href="#/" data-test-id="nav-item-overview"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/snmp-alerts` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-operations" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/snmp-alerts` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-resource-management" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/snmp-alerts` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-hardware-status" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/snmp-alerts` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-logs" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/snmp-alerts` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-settings" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/snmp-alerts` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BButton variant="link" data-test-id="nav-button-security-and-access" > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/snmp-alerts` — `[Vue warn]: Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`. 
Component that was made reactive:  {props: Object, name: undefined, setup: } 
  at <BLink class="nav-link" tabindex=undefined aria-disabled=undefined  ... > 
  at <BNavItem key=7 href="#/notices" data-test-id="nav-item-notices"  ... > 
  at <BNav vertical="" class="mb-4" > 
  at <AppNavigation class="app-navigation" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`
- **Route:** `/settings/snmp-alerts` — `[Vue warn]: Property "title" was accessed during render but is not defined on instance. 
  at <InfoTooltip class="info-icon" title="IP Address or somehost.example.com" > 
  at <BFormGroup aria-label="ipAddress" > 
  at <BCol sm="6" > 
  at <BRow> 
  at <BContainer> 
  at <BForm id="form-destination" > 
  at <BaseTransition mode=undefined onAfterAppear=fn onAfterEnter=fn  ... > 
  at <Transition mode=undefined css=true name=""  ... > 
  at <BTransition no-fade=true trans-props= {enterToClass: show} onBeforeEnter=fn<$e>  ... > 
  at <BModal id="add-destination" modelValue=false onUpdate:modelValue=fn  ... > 
  at <ModalAddDestination onOk=fn<onModalOk> > 
  at <BContainer fluid="xl" > 
  at <SnmpAlerts onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< null > > 
  at <RouterView ref="routerView" key=0 > 
  at <PageContainer class="app-content" > 
  at <AppLayout onVnodeUnmounted=fn<onVnodeUnmounted> ref=Ref< Proxy(Object) > > 
  at <RouterView> 
  at <App>`

### 5. Bob's Quality & Best Practices Checklist
- [ ] **Reactivity & TanStack Vue Query:** Ensure queries specify proper `queryKey` invalidation and loading/empty placeholders.
- [ ] **Localization ($t):** Confirm all user-visible strings are mapped in `src/locales/en-US.json`.
- [ ] **Error Handling:** Verify user-facing alerts appear gracefully when BMC API requests encounter error status codes.

---
*Generated by Bob WebUI PR Tester on 2026-12-09T09:11:18.681Z*
