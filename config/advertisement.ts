export const advertisementConfig = {

  // maximum length of the title, same as the API validation
  maxTitleLength: 255,

  // date format of the validity inputs and values
  dateFormat: 'YYYY-MM-DD',

  // number of publication places shown in a table row before they are collapsed
  maxVisiblePublications: 3,

  image: {
    extensions: ['jpg', 'jpeg', 'png', 'webp'],
    maxSize: 2 * 1024 * 1024,
  },

  // AI generation limits, same as the API validation
  generate: {
    maxMessageLength: 1000,
    maxContentLength: 20000,
  },

}
