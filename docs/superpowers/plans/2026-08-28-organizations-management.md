# Organizations Management Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an `/admin/organizations` CRUD page that mirrors the existing users page and uses `service -> hook -> feature UI -> page`.

**Architecture:** The service owns `/organizations` HTTP calls and normalizes response envelopes. React Query hooks own query keys and cache maintenance. Focused feature components split list orchestration from reusable create/edit form fields, while the route supplies the same Card shell used by Users.

**Tech Stack:** Next.js 16 App Router client components, React 19, TypeScript, TanStack Query 5, existing Radix/shadcn components, Ant Design `message`, i18next.

---

## Chunk 1: Contracts and API Layer

### Task 1: Define organization contracts

**Files:**

- Create: `types/organization.ts`
- Modify: `types/api.ts`
- Modify: `types/index.ts`

- [ ] Add `Organization` with `id`, `code`, `name`, `address`, `tax_code`, `representative_name`, `representative_email`, `representative_phone`, `is_active`, `created_by`, `created_at`, and `updated_at` using the exact number/string/boolean types from the API examples.
- [ ] Add `SchoolAdminPayload` with string fields `name`, `email`, `password`, `phone`, and `wallet_address`.
- [ ] Add `CreateOrganizationPayload` with exactly `code`, `name`, `address`, `tax_code`, `representative_name`, `representative_email`, `representative_phone`, `is_active`, plus nested `school_admin: SchoolAdminPayload`; exclude server-only id/audit fields.
- [ ] Add `UpdateOrganizationPayload` with only `code`, `name`, `address`, `tax_code`, `representative_name`, `representative_email`, `representative_phone`, and `is_active`.
- [ ] Add `ListOrganizationsResponse` with `page`, `pageSize`, `totalItem`, `totalPage`, and `items: Organization[]`.
- [ ] Add `OrganizationResponse` with `status`, `statusCode`, `message`, and `data: Organization`.
- [ ] Add `QueryParamsOrganization` to `types/api.ts` with optional `page`, `pageSize`, and `keyword`.
- [ ] Export the new organization types from `types/index.ts`.

### Task 2: Implement the organization service

**Files:**

- Create: `services/organization.service.ts`
- Modify: `services/index.ts`

- [ ] Define `/organizations` and `/organizations/:id` endpoint constants.
- [ ] Add an internal `unwrapOrganization(response)` helper accepting `Organization | OrganizationResponse` and returning `response.data` for envelope responses.
- [ ] Implement `getOrganizations(params?: QueryParamsOrganization): Promise<ListOrganizationsResponse>` using `GET /organizations` and direct paginated response data.
- [ ] Implement `getOrganizationById(id: string): Promise<Organization>` using `GET /organizations/:id` and envelope normalization.
- [ ] Implement `createOrganization(payload: CreateOrganizationPayload): Promise<Organization>` using `POST /organizations`; normalize direct or envelope responses.
- [ ] Implement `updateOrganization(id: string, payload: UpdateOrganizationPayload): Promise<Organization>` using `PATCH /organizations/:id`; normalize direct or envelope responses.
- [ ] Implement `deleteOrganization(id: string): Promise<void>` using `DELETE /organizations/:id`.
- [ ] Export `organizationService` from `services/index.ts`.

### Chunk 1 Verification

- [ ] Run `npx tsc --noEmit`; expect exit code 0 or only pre-existing errors unrelated to changed files, which must be reported before continuing.
- [ ] Inspect `services/organization.service.ts` and confirm create contains `school_admin`, update does not, list is not unwrapped, and detail is unwrapped.

## Chunk 2: Hooks and Feature UI

### Task 3: Add React Query hooks

**Files:**

- Create: `hooks/use-organizations.ts`
- Modify: `hooks/index.ts`

- [ ] Define `ORGANIZATION_QUERY_KEYS` with `all`, `lists`, `list(params)`, `details`, and `detail(id)` keys.
- [ ] Implement `useOrganizations(params, options)` calling `organizationService.getOrganizations(params)`.
- [ ] Implement `useOrganization(id, options)` calling `getOrganizationById(id)` and enabling only when `id` is non-empty and caller `enabled` is not false.
- [ ] Implement create mutation that invalidates list queries before calling the caller-provided `onSuccess` callback.
- [ ] Implement update mutation taking `{ id, payload }`, invalidating lists, setting the returned organization in `detail(data.id)`, then calling caller `onSuccess`.
- [ ] Implement delete mutation taking an id, invalidating lists and removing that detail query, then calling caller `onSuccess`.
- [ ] Preserve all other caller mutation options by spreading them without allowing them to replace the service mutation or internal cache maintenance.
- [ ] Export the hooks from `hooks/index.ts`.

### Task 4: Add organization form fields

**Files:**

- Create: `features/admin/organizations/types/organization-form.types.ts`
- Create: `features/admin/organizations/types/index.ts`
- Create: `features/admin/organizations/components/organization-form-fields.tsx`

- [ ] Define `OrganizationFormData` with the eight update fields plus nested `school_admin` fields.
- [ ] Define `emptyOrganizationForm` with empty strings, `is_active: true`, and an empty nested school admin.
- [ ] Define `organizationToForm(organization)` to map detail/list records into update form data while leaving school admin empty.
- [ ] Render organization fields: code, name, address, tax code, representative name/email/phone, and active `Switch`.
- [ ] For `mode="create"`, render a separated school administrator section with name, email, password, phone, and wallet address.
- [ ] For `mode="update"`, omit every school administrator input.
- [ ] Accept an `idPrefix` prop so simultaneously mounted create/edit dialogs do not produce duplicate input ids.
- [ ] Use responsive one/two-column grids and existing `Input`, `Label`, and `Switch` components.

### Task 5: Add organizations list orchestration

**Files:**

- Create: `features/admin/organizations/components/organization-list.tsx`
- Create: `features/admin/organizations/components/index.ts`
- Create: `features/admin/organizations/index.ts`

- [ ] Add state for search, page 1, page size 10, create dialog, selected edit organization, create/edit forms, and selected delete organization.
- [ ] Debounce search by 300 ms and call `useOrganizations({ page, pageSize, keyword })`; set page to 1 immediately whenever the search input changes.
- [ ] On edit click, set the list row as initial edit form data, open the dialog, and enable `useOrganization(selectedId)`.
- [ ] When detail data arrives, replace the edit form with `organizationToForm(detail)` so submission uses authoritative API data.
- [ ] Create with explicit payload fields and nested `school_admin`; require code/name, representative name/email, and school admin name/email/password before enabling submit.
- [ ] Update with explicit organization fields only; require code/name and representative name/email, and disable save while detail is loading or failed.
- [ ] On create/update success, close/reset the dialog and show translated success messages; on delete success show the translated delete message.
- [ ] On mutation or detail failure, show `extractErrorMessage(error)` through Ant Design `message.error`.
- [ ] Render the users-style toolbar with Search, Refresh, and Add buttons.
- [ ] Render create and edit `DialogContent` with a wider responsive width and `max-height`/vertical scrolling so all fields remain accessible on small screens.
- [ ] Render loading skeleton rows and an empty-state Card.
- [ ] Render a horizontally scrollable table with code, name, representative name/email, phone, active Badge, edit action, and delete action.
- [ ] Render `GenericPagination` when `totalItem > 0` using API `page`, `totalPage`, and `totalItem`.
- [ ] Render `ModalDelete`; accept its existing immediate-close-on-confirm behavior and mutate the selected id.
- [ ] Export `OrganizationList` through both feature barrel files.

### Chunk 2 Verification

- [ ] Run `npx tsc --noEmit`; expect exit code 0.
- [ ] Manually inspect payload construction: create includes nested `school_admin`; update excludes it.
- [ ] Manually inspect search reset, detail-prefilled edit flow, loading/error save disablement, delete confirmation, pagination props, and translated success/error messages.

## Chunk 3: Route, Navigation, and i18n

### Task 6: Add route and translations

**Files:**

- Create: `app/admin/organizations/page.tsx`
- Create: `shared/i18n/locales/vi/organizations.ts`
- Create: `shared/i18n/locales/en/organizations.ts`
- Modify: `shared/i18n/index.ts`

- [ ] Create the client page with `pageTitle`, `pageSubtitle`, `organizationsList`, and `organizationsListDescription` inside the same heading/Card structure as Users.
- [ ] Add translation keys for toolbar/actions: `refresh`, `addOrganization`, `cancel`, `createOrganization`, `saveOrganization`, and `deleteOrganization`.
- [ ] Add dialog/message keys: `addOrganizationDialogTitle`, `addOrganizationDialogDescription`, `editOrganizationDialogTitle`, `editOrganizationDialogDescription`, `deleteOrganizationDialogTitle`, `deleteOrganizationConfirmation`, `createOrganizationSuccess`, `updateOrganizationSuccess`, `deleteOrganizationSuccess`, and `loadOrganizationError`.
- [ ] Add field keys `code`, `codePlaceholder`, `name`, `namePlaceholder`, `address`, `addressPlaceholder`, `taxCode`, `taxCodePlaceholder`, `representativeName`, `representativeNamePlaceholder`, `representativeEmail`, `representativeEmailPlaceholder`, `representativePhone`, `representativePhonePlaceholder`, `isActive`, `active`, and `inactive`.
- [ ] Add school administrator keys `schoolAdminSection`, `schoolAdminName`, `schoolAdminNamePlaceholder`, `schoolAdminEmail`, `schoolAdminEmailPlaceholder`, `schoolAdminPassword`, `schoolAdminPasswordPlaceholder`, `schoolAdminPhone`, `schoolAdminPhonePlaceholder`, `schoolAdminWalletAddress`, and `schoolAdminWalletAddressPlaceholder`.
- [ ] Add table/search/empty keys: `searchOrganizations`, `representative`, `phone`, `status`, `actions`, and `noOrganizationsYet`.
- [ ] Register Vietnamese and English `organizations` resources and add `organizations` to the i18n namespace list.

### Task 7: Add sidebar navigation

**Files:**

- Modify: `shared/i18n/locales/vi/sidebar.ts`
- Modify: `shared/i18n/locales/en/sidebar.ts`
- Modify: `components/app-sidebar.tsx`

- [ ] Add `organizations` sidebar translations: `Tổ chức` and `Organizations`.
- [ ] Add `Building2` to the existing lucide import without restoring any icons removed by the user's local changes.
- [ ] Add a main nav item using `t('sidebar:organizations')`, `/admin/organizations`, and `Building2` next to the Users item.

### Chunk 3 Verification

- [ ] Run `npx tsc --noEmit`; expect exit code 0.
- [ ] Inspect both locale objects and confirm every `organizations:*` and `sidebar:organizations` key used by components exists in Vietnamese and English.
- [ ] Inspect the sidebar diff and confirm only the organization icon/item is added on top of pre-existing local changes.

## Final Verification

- [ ] Run `npm run lint`; expect exit code 0.
- [ ] Run `npx prettier --check app/admin/organizations/page.tsx components/app-sidebar.tsx features/admin/organizations/**/*.ts features/admin/organizations/**/*.tsx hooks/index.ts hooks/use-organizations.ts services/index.ts services/organization.service.ts shared/i18n/index.ts shared/i18n/locales/en/organizations.ts shared/i18n/locales/en/sidebar.ts shared/i18n/locales/vi/organizations.ts shared/i18n/locales/vi/sidebar.ts types/api.ts types/index.ts types/organization.ts`; expect all matched files formatted.
- [ ] Run `npm run build`; expect exit code 0.
- [ ] Review `git diff --stat`, `git status --short`, and task-relevant diffs; confirm unrelated user changes remain intact.
- [ ] Verify requirement checklist: service-to-hook flow, list/search/pagination, GET detail edit hydration, POST nested school admin, PATCH without school admin, DELETE confirmation, users-style UI, sidebar route, and bilingual translations.
