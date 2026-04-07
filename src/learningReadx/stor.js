import { createStore } from "redux";
import { ProductReduser } from "./reduser/reduser";

const reduxStore = createStore(ProductReduser);

export default reduxStore;
