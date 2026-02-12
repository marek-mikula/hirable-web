export const positionCandidateConfig = {

  // maximum number of idle days after which a red pulsing
  // dot shows up in the kanban
  maxIdleDays: 2,

  // maximum number of actions showing in kanban board
  maxActionsInKanban: 3,

  // number of pixels the kanban board scrolls horizontally with
  // the scroll buttons (width of a column and the gap between columns)
  kanbanScrollStep: 358,

  // minimum AI score (fit) of each score band, lower scores are weak
  scoreBands: {
    strong: 80,
    good: 60,
    partial: 40,
  },

}
