import React from "react";
import { applyMiddleware, compose, createStore } from "redux";
import { thunk } from "redux-thunk";
import { rootReduser } from "./reduser/combineReduser";
const store = createStore(rootReduser, compose(applyMiddleware(thunk)));
export default store;
