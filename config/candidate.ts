export const candidateConfig = {

  /*
    |--------------------------------------------------------------------------
    | Files
    |--------------------------------------------------------------------------
    |
    | List of available extensions, max. file size for CVs and other files and max. number of files.
    |
    */

  files: {
    cv: {
      extensions: ['pdf', 'docx'],
      maxSize: 2 * 1024 * 1024,
    },
    other: {
      extensions: ['pdf', 'docx', 'xlsx', 'jpg', 'jpeg', 'png'],
      maxSize: 2 * 1024 * 1024,
      maxFiles: 5,
    },
  },

  // maximum number of tags for candidate entity
  maxTags: 10,

  // maximum number of experience items for candidate entity
  maxExperience: 20,

}
