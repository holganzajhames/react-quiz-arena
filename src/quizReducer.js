export const initialState = {
  questions: [],
  status: 'loading', // loading, error, ready, active, finished
  index: 0,
  answer: null,
  points: 0,
  secondsLeft: 0,
  lifelineUsed: false,
  hiddenOptions: [],
}

export function quizReducer(state, action) {
  switch (action.type) {
    case 'loaded':
      return { ...state, questions: action.questions, status: 'ready' }
    case 'failed':
      return { ...state, status: 'error' }
    case 'start':
      return {
        ...state,
        status: 'active',
        questions: action.questions ?? state.questions,
        index: 0,
        answer: null,
        points: 0,
        lifelineUsed: false,
        hiddenOptions: [],
        secondsLeft: state.questions.length * action.secondsPerQuestion,
      }
    case 'lifeline': {
      if (state.status !== 'active' || state.answer !== null || state.lifelineUsed) return state
      const correct = state.questions[state.index].answer
      const hiddenOptions = [0, 1, 2, 3].filter(i => i !== correct).slice(0, 2)
      return { ...state, lifelineUsed: true, hiddenOptions }
    }
    case 'answer': {
      if (state.status !== 'active' || state.answer !== null || state.hiddenOptions.includes(action.option)) return state
      const question = state.questions[state.index]
      let points = state.points
      if (action.option === question.answer) points = points + 10
      return { ...state, answer: action.option, points }
    }
    case 'next':
      if (state.index + 1 === state.questions.length) {
        return { ...state, status: 'finished' }
      }
      return { ...state, index: state.index + 1, answer: null, hiddenOptions: [] }
    case 'tick':
      if (state.secondsLeft <= 1) {
        return { ...state, secondsLeft: 0, status: 'finished' }
      }
      return { ...state, secondsLeft: state.secondsLeft - 1 }
    case 'restart':
      return { ...state, status: 'ready', hiddenOptions: [], lifelineUsed: false }
    default:
      throw new Error('Unknown action: ' + action.type)
  }
}
