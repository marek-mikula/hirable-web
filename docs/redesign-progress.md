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

- [x] `app.vue`
- [x] `components/dataGrid/Pagination.vue`
- [x] `components/dataGrid/SettingsModal.vue`
- [x] `components/dataGrid/Table.vue`
- [x] `components/layout/LanguageDropdown.vue`
- [x] `components/layout/PageTitle.vue`
- [x] `components/layout/ProfileDropdown.vue`
- [x] `components/layout/notification/Card.vue`
- [x] `components/layout/notification/Panel.vue`
- [x] `error.vue`
- [x] `layouts/app.vue`
- [x] `layouts/default.vue`

## 4. Pipeline

- [x] `components/interview/ActionSelect.vue`
- [x] `components/interview/DetailModal.vue`
- [x] `components/interview/GenerateModal.vue`
- [x] `components/interview/List.vue`
- [x] `components/interview/Structure.vue`
- [x] `components/interview/generate/History.vue`
- [x] `components/interview/generate/Preview.vue`
- [x] `components/position/candidate/DetailInfo.vue`
- [x] `components/position/candidate/DetailModal.vue`
- [x] `components/position/candidate/EvaluateModal.vue`
- [x] `components/position/candidate/EvaluationsModal.vue`
- [x] `components/position/candidate/RequestEvaluationModal.vue`
- [x] `components/position/candidate/ShareModal.vue`
- [x] `components/position/candidate/StoreModal.vue`
- [x] `components/position/candidate/action/Card.vue`
- [x] `components/position/candidate/action/Dropdown.vue`
- [x] `components/position/candidate/action/StoreModal.vue`
- [x] `components/position/candidate/action/UpdateModal.vue`
- [x] `components/position/candidate/evaluation/Badge.vue`
- [x] `components/position/candidate/evaluation/Item.vue`
- [x] `components/position/candidate/evaluation/State.vue`
- [x] `components/position/candidate/priority/Dropdown.vue`
- [x] `components/position/candidate/score/Badge.vue`
- [x] `components/position/candidate/score/Failed.vue`
- [x] `components/position/candidate/score/FailedBadge.vue`
- [x] `components/position/candidate/score/Info.vue`
- [x] `components/position/candidate/score/Popover.vue`
- [x] `components/position/kanban/Card.vue`
- [x] `components/position/kanban/Column.vue`
- [x] `components/position/kanban/ColumnSettingsDropdown.vue`
- [x] `components/position/kanban/FilterModal.vue`
- [x] `components/position/kanban/MoveModal.vue`
- [x] `components/position/kanban/SettingsDropdown.vue`
- [x] `components/position/kanban/Table.vue`
- [x] `components/position/processStep/SetOrderModal.vue`
- [x] `components/position/processStep/StoreModal.vue`
- [x] `components/position/processStep/UpdateModal.vue`
- [x] `components/processStep/StoreModal.vue`
- [x] `components/processStep/UpdateModal.vue`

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
- [x] `components/candidate/DuplicateAlert.vue`
- [x] `components/candidate/MergeForm.vue`
- [x] `components/candidate/StoreModal.vue`
- [x] `components/candidate/detail/EditModal.vue`
- [x] `components/candidate/detail/Info.vue`
- [x] `components/candidate/detail/Tabs.vue`
- [x] `components/candidate/evaluation/List.vue`
- [x] `components/candidate/form/Experience.vue`
- [x] `components/candidate/source/Badge.vue`
- [x] `components/candidate/source/List.vue`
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

- [x] `i18n/locales/en.json` (30 emoji keys)
- [x] `i18n/locales/cs.json` (30 emoji keys)
- [x] `functions/select.ts` (star options)

## Baseline

Reference screenshots are kept outside the repository. They are taken from a copy of `master`.

- [ ] Every reachable screen at 1440 px and 390 px
