"use client"

import { Provider } from "react-redux";
import store from "@/app/redux/store/store";

import AddTaskContainer from "@/app/(pages)/addTask/componetns/add task container/AddTaskContainer";

export default function page() {

    return (
        <>
            <div className="grid place-content-center">
                <Provider store={store}>
                    <AddTaskContainer/>
                </Provider>
            </div>
        </>
    )
}