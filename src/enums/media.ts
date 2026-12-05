/** Image formats the media library accepts, by sharp's name for them. */
export enum MediaFormat {
  Jpeg = 'jpeg',
  Png = 'png',
  Webp = 'webp',
}

/** Filters of the media library grid. */
export enum MediaFilter {
  All = 'all',
  Unused = 'unused',
  MissingAlt = 'missing-alt',
  Deleted = 'deleted',
}

/** Tabs of the image picker dialog. */
export enum PickerTab {
  Library = 'library',
  Upload = 'upload',
}
