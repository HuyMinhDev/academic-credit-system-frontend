# Organizations Management Design

## Goal

Add an admin organizations management page that follows the existing users page UI and the repository's `service -> hook -> feature UI -> page` structure.

## Scope

- Add an `/admin/organizations` page.
- Add an Organizations item to the main admin sidebar.
- Support organization list, keyword search, pagination, create, update, and delete.
- Keep Vietnamese and English translations consistent with the existing users feature.
- Preserve unrelated local changes already present in `components/app-sidebar.tsx`.

## API Contract

The service uses the existing `apiClient`, whose base URL already includes the API prefix configured by the application.

- `GET /organizations?page&pageSize&keyword` returns the paginated payload directly.
- `GET /organizations/:id` returns an API envelope whose `data` property is the organization.
- `POST /organizations` accepts organization fields and a nested `school_admin` object.
- `PATCH /organizations/:id` accepts organization fields without `school_admin`.
- `DELETE /organizations/:id` removes an organization.

Create and update responses may be returned either directly or in the same success envelope used by the detail endpoint. The service normalizes both shapes so hooks and components always receive an `Organization` object.

### Field Schema

| Type                        | Fields                                                                                                                                                                                                                                                                     |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Organization`              | `id: number`, `code: string`, `name: string`, `address: string`, `tax_code: string`, `representative_name: string`, `representative_email: string`, `representative_phone: string`, `is_active: boolean`, `created_by: number`, `created_at: string`, `updated_at: string` |
| `ListOrganizationsResponse` | `page: number`, `pageSize: number`, `totalItem: number`, `totalPage: number`, `items: Organization[]`                                                                                                                                                                      |
| `SchoolAdminPayload`        | `name: string`, `email: string`, `password: string`, `phone: string`, `wallet_address: string`                                                                                                                                                                             |
| `CreateOrganizationPayload` | `code`, `name`, `address`, `tax_code`, `representative_name`, `representative_email`, `representative_phone`, `is_active`, plus `school_admin: SchoolAdminPayload`                                                                                                         |
| `UpdateOrganizationPayload` | `code`, `name`, `address`, `tax_code`, `representative_name`, `representative_email`, `representative_phone`, `is_active`; no `school_admin`                                                                                                                               |

All create and update organization fields use the same string/boolean types as `Organization`. The API examples return concrete strings rather than nullable fields, so the frontend models them as strings and sends empty optional form values as empty strings.

## Architecture

### Types

`types/organization.ts` defines the organization entity, list response, school administrator create payload, create payload, update payload, and supported API response envelope.

### Service

`services/organization.service.ts` owns endpoint construction and raw HTTP calls. It unwraps envelope responses at the service boundary and exposes entity-shaped results to consumers.

### Hooks

`hooks/use-organizations.ts` defines stable React Query keys and hooks for list, detail, create, update, and delete. Successful mutations invalidate the organization list; update also refreshes the matching detail cache when response data is available. User-provided mutation callbacks are composed with cache maintenance rather than replacing it.

### Feature UI

`features/admin/organizations/components/organization-list.tsx` owns interactive list state, debounced keyword search, page selection, dialogs, mutation feedback, and table rendering. Form fields are extracted into a focused component inside the same feature folder to keep create and edit forms consistent.

`app/admin/organizations/page.tsx` supplies the page title and Card shell, matching `app/admin/users/page.tsx`.

## UI Behavior

- The toolbar contains a debounced search field, refresh button, and add organization button.
- Changing the search input resets pagination to page 1 before querying the debounced keyword.
- The table displays code, organization name, representative contact, phone, active status, and actions.
- Loading renders table skeletons; an empty response renders an empty-state Card.
- Pagination uses `GenericPagination` with page size 10.
- Create uses a scrollable dialog containing organization information and required school administrator fields.
- Edit opens from the selected list row, then loads `GET /organizations/:id` through the detail hook before submission so the form uses the authoritative record. The list row provides the initial form values while detail data is loading.
- Delete uses `ModalDelete` and displays the selected organization name.
- The existing `ModalDelete` closes immediately after confirmation; delete errors are reported through a message and the cached list remains unchanged.
- Successful create, update, and delete operations close their dialogs, refresh cached list data, and show translated success messages.
- API failures use `extractErrorMessage` and the existing Ant Design message API.

## Validation

The create action requires organization code/name, representative name/email, and school administrator name/email/password. The update action requires organization code/name and representative name/email. Optional address, tax code, phone, and wallet fields are passed as entered. The active state is controlled by the existing Switch component.

## Integration

- Export organization types from `types/index.ts`.
- Export the organization service from `services/index.ts`.
- Export organization hooks from `hooks/index.ts`.
- Register the `organizations` namespace in `shared/i18n/index.ts`.
- Add Vietnamese and English translations for the page, forms, table, actions, messages, and sidebar item.
- Add a `Building2` sidebar icon linking to `/admin/organizations` without modifying other navigation behavior.

## Verification

The repository has no project test runner or test script. Verification therefore consists of `npx tsc --noEmit`, `npm run lint`, Prettier checking for changed files where practical, `npm run build`, and manual diff review against the requested API fields and CRUD behavior.
