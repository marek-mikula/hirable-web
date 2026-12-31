# Dark redesign progress

Temporary file, deleted in the last commit. An item is ticked only when it is redesigned and checked in the running app.

## 1. Foundation

- [ ] `assets/css/tailwind.css` (tokens, base styles)
- [x] `assets/css/main.css`
- [x] `nuxt.config.ts` (font, icon, colour scheme)
- [x] `assets/images/logo.svg`
- [x] `public/favicon/*`
- [x] `directives/tooltip.ts`

## 2. Primitives

- [x] `components/common/Alert.vue`
- [x] `components/common/AsyncData.vue`
- [x] `components/common/Badge.vue`
- [x] `components/common/Button.vue`
- [x] `components/common/Clipboard.vue`
- [x] `components/common/Dropdown.vue`
- [x] `components/common/DropdownButton.vue`
- [x] `components/common/DropdownMenu.vue`
- [x] `components/common/Error.vue`
- [x] `components/common/File.vue`
- [x] `components/common/FilePreviewModal.vue`
- [x] `components/common/Form.vue`
- [x] `components/common/Indicator.vue`
- [x] `components/common/Link.vue`
- [x] `components/common/LinkButton.vue`
- [x] `components/common/Loader.vue`
- [x] `components/common/LocaleSwitch.vue`
- [x] `components/common/Logo.vue`
- [x] `components/common/Modal.vue`
- [x] `components/common/Popover.vue`
- [x] `components/common/RichText.vue`
- [x] `components/common/Scale.vue`
- [x] `components/common/Spinner.vue`
- [x] `components/common/Table.vue`
- [x] `components/common/Toast.vue`
- [x] `components/common/WrapperButton.vue`
- [x] `components/common/modal/Confirm.vue`
- [x] `components/form/BasicSelect.vue`
- [x] `components/form/Checkbox.vue`
- [x] `components/form/Editor.vue`
- [x] `components/form/FileUpload.vue`
- [x] `components/form/Input.vue`
- [x] `components/form/Label.vue`
- [x] `components/form/Message.vue`
- [x] `components/form/MultiFileUpload.vue`
- [x] `components/form/MultiSelect.vue`
- [x] `components/form/SearchMultiSelect.vue`
- [x] `components/form/SearchSelect.vue`
- [x] `components/form/Select.vue`
- [x] `components/form/Slider.vue`
- [x] `components/form/SuggestInput.vue`
- [x] `components/form/Tags.vue`
- [x] `components/form/Textarea.vue`
- [x] `components/form/Toggle.vue`
- [ ] `components/icon/LinkedIn.vue`
- [x] `pages/components.vue`

## 3. Shell

- [ ] `app.vue`
- [ ] `components/dataGrid/Pagination.vue`
- [ ] `components/dataGrid/SettingsModal.vue`
- [ ] `components/dataGrid/Table.vue`
- [ ] `components/layout/LanguageDropdown.vue`
- [ ] `components/layout/PageTitle.vue`
- [ ] `components/layout/ProfileDropdown.vue`
- [ ] `components/layout/notification/Card.vue`
- [ ] `components/layout/notification/Panel.vue`
- [ ] `error.vue`
- [ ] `layouts/app.vue`
- [ ] `layouts/default.vue`

## 4. Pipeline

- [ ] `components/interview/ActionSelect.vue`
- [ ] `components/interview/DetailModal.vue`
- [ ] `components/interview/GenerateModal.vue`
- [ ] `components/interview/List.vue`
- [ ] `components/interview/Structure.vue`
- [ ] `components/interview/generate/History.vue`
- [ ] `components/interview/generate/Preview.vue`
- [ ] `components/position/candidate/DetailInfo.vue`
- [ ] `components/position/candidate/DetailModal.vue`
- [ ] `components/position/candidate/EvaluateModal.vue`
- [ ] `components/position/candidate/EvaluationsModal.vue`
- [ ] `components/position/candidate/RequestEvaluationModal.vue`
- [ ] `components/position/candidate/ShareModal.vue`
- [ ] `components/position/candidate/StoreModal.vue`
- [ ] `components/position/candidate/action/Card.vue`
- [ ] `components/position/candidate/action/Dropdown.vue`
- [ ] `components/position/candidate/action/StoreModal.vue`
- [ ] `components/position/candidate/action/UpdateModal.vue`
- [ ] `components/position/candidate/evaluation/Badge.vue`
- [ ] `components/position/candidate/evaluation/Item.vue`
- [ ] `components/position/candidate/evaluation/State.vue`
- [ ] `components/position/candidate/priority/Dropdown.vue`
- [ ] `components/position/candidate/score/Badge.vue`
- [ ] `components/position/candidate/score/Failed.vue`
- [ ] `components/position/candidate/score/FailedBadge.vue`
- [ ] `components/position/candidate/score/Info.vue`
- [ ] `components/position/candidate/score/Popover.vue`
- [ ] `components/position/kanban/Card.vue`
- [ ] `components/position/kanban/Column.vue`
- [ ] `components/position/kanban/ColumnSettingsDropdown.vue`
- [ ] `components/position/kanban/FilterModal.vue`
- [ ] `components/position/kanban/MoveModal.vue`
- [ ] `components/position/kanban/SettingsDropdown.vue`
- [ ] `components/position/kanban/Table.vue`
- [ ] `components/position/processStep/SetOrderModal.vue`
- [ ] `components/position/processStep/StoreModal.vue`
- [ ] `components/position/processStep/UpdateModal.vue`
- [ ] `components/processStep/StoreModal.vue`
- [ ] `components/processStep/UpdateModal.vue`

## 5. Remaining app pages

- [ ] `components/advertisement/Actions.vue`
- [ ] `components/advertisement/Form.vue`
- [ ] `components/advertisement/GenerateModal.vue`
- [ ] `components/advertisement/PublicationBadges.vue`
- [ ] `components/advertisement/PublicationLink.vue`
- [ ] `components/advertisement/PublicationList.vue`
- [ ] `components/advertisement/State.vue`
- [ ] `components/advertisement/ValidityRange.vue`
- [ ] `components/advertisement/detail/Image.vue`
- [ ] `components/advertisement/detail/Info.vue`
- [ ] `components/advertisement/form/Publications.vue`
- [ ] `components/advertisement/generate/History.vue`
- [ ] `components/advertisement/generate/Preview.vue`
- [ ] `components/candidate/DuplicateAlert.vue`
- [ ] `components/candidate/MergeForm.vue`
- [ ] `components/candidate/StoreModal.vue`
- [ ] `components/candidate/detail/EditModal.vue`
- [ ] `components/candidate/detail/Info.vue`
- [ ] `components/candidate/detail/Tabs.vue`
- [ ] `components/candidate/evaluation/List.vue`
- [ ] `components/candidate/form/Experience.vue`
- [ ] `components/candidate/source/Badge.vue`
- [ ] `components/candidate/source/List.vue`
- [ ] `components/company/contact/StoreModal.vue`
- [ ] `components/company/contact/UpdateModal.vue`
- [ ] `components/company/invitation/StoreModal.vue`
- [ ] `components/company/profile/AIForm.vue`
- [ ] `components/company/profile/BasicInfoForm.vue`
- [ ] `components/company/profile/Navigation.vue`
- [ ] `components/company/profile/PositionProcessForm.vue`
- [ ] `components/dashboard/MetricTile.vue`
- [ ] `components/dashboard/PositionCandidateGrid.vue`
- [ ] `components/dashboard/PositionGrid.vue`
- [ ] `components/note/Form.vue`
- [ ] `components/note/Item.vue`
- [ ] `components/note/Panel.vue`
- [ ] `components/position/Form.vue`
- [ ] `components/position/RequirementList.vue`
- [ ] `components/position/State.vue`
- [ ] `components/position/approval/Badge.vue`
- [ ] `components/position/approval/Form.vue`
- [ ] `components/position/approval/HistoryModal.vue`
- [ ] `components/position/approval/Info.vue`
- [ ] `components/position/approval/State.vue`
- [ ] `components/position/approval/Table.vue`
- [ ] `components/position/detail/CancelModal.vue`
- [ ] `components/position/detail/ClosureAlert.vue`
- [ ] `components/position/detail/EditModal.vue`
- [ ] `components/position/detail/Info.vue`
- [ ] `components/position/detail/ShareDropdown.vue`
- [ ] `components/position/detail/StateButtons.vue`
- [ ] `components/position/detail/Tabs.vue`
- [ ] `components/position/form/AIDropdown.vue`
- [ ] `components/position/form/FillFromFileModal.vue`
- [ ] `components/position/form/FillFromPromptModal.vue`
- [ ] `components/position/form/Requirements.vue`
- [ ] `components/position/statistics/Card.vue`
- [ ] `components/position/statistics/Evaluations.vue`
- [ ] `components/position/statistics/Funnel.vue`
- [ ] `components/position/statistics/Sources.vue`
- [ ] `components/position/statistics/Summary.vue`
- [ ] `components/position/statistics/Tile.vue`
- [ ] `components/publicationChannel/FormModal.vue`
- [ ] `components/search/Chips.vue`
- [ ] `components/search/EmptyState.vue`
- [ ] `components/search/Highlight.vue`
- [ ] `components/search/Item.vue`
- [ ] `components/search/Matches.vue`
- [ ] `components/search/MediaIcon.vue`
- [ ] `components/search/Meta.vue`
- [ ] `components/search/Results.vue`
- [ ] `components/search/Tabs.vue`
- [ ] `components/search/item/Advertisement.vue`
- [ ] `components/search/item/Candidate.vue`
- [ ] `components/search/item/Contact.vue`
- [ ] `components/search/item/Position.vue`
- [ ] `components/search/item/User.vue`
- [ ] `components/token/InvitationState.vue`
- [ ] `components/user/Avatar.vue`
- [ ] `components/user/Contact.vue`
- [ ] `components/user/Role.vue`
- [ ] `components/user/profile/LanguageForm.vue`
- [ ] `components/user/profile/Navigation.vue`
- [ ] `components/user/profile/PasswordForm.vue`
- [ ] `components/user/profile/PersonalInfoForm.vue`
- [ ] `pages/advertisements/index.vue`
- [ ] `pages/candidates/[id].vue`
- [ ] `pages/candidates/[id]/evaluation.vue`
- [ ] `pages/candidates/[id]/index.vue`
- [ ] `pages/candidates/[id]/positions.vue`
- [ ] `pages/candidates/index.vue`
- [ ] `pages/candidates/merge/[id].vue`
- [ ] `pages/company.vue`
- [ ] `pages/company/contacts.vue`
- [ ] `pages/company/index.vue`
- [ ] `pages/company/invitations.vue`
- [ ] `pages/company/publication-channels.vue`
- [ ] `pages/company/settings.vue`
- [ ] `pages/company/users.vue`
- [ ] `pages/dashboard/[metric].vue`
- [ ] `pages/index.vue`
- [ ] `pages/positions/[id].vue`
- [ ] `pages/positions/[id]/advertisements/[advertisementId]/edit.vue`
- [ ] `pages/positions/[id]/advertisements/[advertisementId]/index.vue`
- [ ] `pages/positions/[id]/advertisements/create.vue`
- [ ] `pages/positions/[id]/advertisements/index.vue`
- [ ] `pages/positions/[id]/candidates.vue`
- [ ] `pages/positions/[id]/index.vue`
- [ ] `pages/positions/[id]/statistics.vue`
- [ ] `pages/positions/approve/[id].vue`
- [ ] `pages/positions/create.vue`
- [ ] `pages/positions/edit/[id].vue`
- [ ] `pages/positions/index.vue`
- [ ] `pages/profile.vue`
- [ ] `pages/profile/index.vue`
- [ ] `pages/profile/privacy.vue`
- [ ] `pages/profile/settings.vue`
- [ ] `pages/search.vue`

## 6. Public pages

- [ ] `components/apply/Form.vue`
- [ ] `components/forgottenPassword/Form.vue`
- [ ] `components/login/Form.vue`
- [ ] `components/register/Form.vue`
- [ ] `components/register/RequestForm.vue`
- [ ] `components/resetPassword/Form.vue`
- [ ] `components/verification/ResendAlert.vue`
- [ ] `components/verification/VerifyEmail.vue`
- [ ] `pages/apply/index.vue`
- [ ] `pages/apply/success.vue`
- [ ] `pages/approve.vue`
- [ ] `pages/forgotten-password.vue`
- [ ] `pages/invitation.vue`
- [ ] `pages/login.vue`
- [ ] `pages/password-reset.vue`
- [ ] `pages/register-request.vue`
- [ ] `pages/register.vue`
- [ ] `pages/verify-email.vue`

## Classes built in TypeScript

- [x] `directives/tooltip.ts`

## Text

- [ ] `i18n/locales/en.json` (30 emoji keys)
- [ ] `i18n/locales/cs.json` (30 emoji keys)
- [ ] `functions/select.ts` (star options)

## Baseline

Reference screenshots are kept outside the repository. They are taken from a copy of `master`.

- [ ] Every reachable screen at 1440 px and 390 px
