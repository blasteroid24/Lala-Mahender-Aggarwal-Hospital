import {
  deleteListDraft,
  reorderListDraft,
  restoreVersionAsDraft,
  saveListDraft,
  saveSettingDraft,
  setListDraftActive,
} from '@/server/actions/drafts'

/**
 * The actions the content editors call. Every content change is a draft until Publish (stage 8, D-050): there is no
 * way to change the website directly.
 */
const CONTENT_ACTIONS = {
  saveListItem: saveListDraft,
  setListItemActive: setListDraftActive,
  deleteListItem: deleteListDraft,
  reorderList: reorderListDraft,
  saveSetting: saveSettingDraft,
  restoreVersion: restoreVersionAsDraft,
}

export const useContentActions = () => CONTENT_ACTIONS
