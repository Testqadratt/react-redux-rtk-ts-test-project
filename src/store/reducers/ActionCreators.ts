import axios, { AxiosError } from "axios";
import { AppDispatch } from "../store";
import { IUser } from "../../models/IUser";
import { userSlice } from "./UserSlice";
import { createAsyncThunk } from "@reduxjs/toolkit";

// export const fetchUsers = () => async (dispatch: AppDispatch) => {
//     try {
//         dispatch(userSlice.actions.usersFetching());
//         const respond = await axios.get<IUser[]>('https://jsonplaceholder.typicode.com/users');
//         dispatch(userSlice.actions.usersFetchingSuccess(respond.data));
//     } catch (e) {
//         if (e instanceof AxiosError) {
//             dispatch(userSlice.actions.usersFetchingError(e.message))
//         } else {
//           dispatch(userSlice.actions.usersFetchingError('Error occured while fetching users'))
//         }
//     }
// }

export const fetchUsers = createAsyncThunk(
    'type/fetchAll',
    async (_, thunkAPI) => {
        try {
            const respond = await axios.get<IUser[]>('https://jsonplaceholder.typicode.com/users');
            return respond.data;
        } catch (e) {
            return thunkAPI.rejectWithValue('Error occured while fetching users');
        }
    }
)