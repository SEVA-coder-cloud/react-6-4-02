const initialState = {
  tasks: []
}

const reducer = (state = initialState, action) => {
  // action = {type: String, payload: {}}
  // Date.now().toString(37)
  switch (action.type) {
    case "ADD_TASK":
      return {
        ...state,
        tasks: [
          ...state.tasks,
          {
            text: action.payload,
            completed: false,
            id: Date.now().toString(36)
          }
        ]
      };
    case "DELETE_TASK":
    return {
      ...state,
      tasks: state.tasks.filter(task => task.id === action.payload)
    };
  case "TOGGLE_TASK":
    return {
      ...state,
      tasks: state.tasks.map(task => task.id === action.payload
        ? {
            ...task,
            completed: !task.completed
          }
        : task
      )
    };
   case "SET_FILTER":
    return {
      ...state,
    filter:action.payload
 
  }
  default:return state
};
}
export default reducer