import { initialState } from "../state/state"

export const ProductReduser = (state = initialState, action) => {
    if (action.type === "ADD_TO_CART") {
        console.log("state change hua hai ")
        return (
            state = {...state,
               data: state.data+1
            }
        )
    }
    else {
        return state
    }
}