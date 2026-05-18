import {create} from 'zustand';
import {persist , devtools} from 'zustand/middleware';
import {immer} from  'zustand/middleware/immer';
import axios from 'axios';


export const useAuthStore = create(persist(devtools(immer((set) => ({
    token: null,
    authUser: (email, password) => {
        axios.post('https://reqres.in/api/login', 
            { email, password },
            { headers: { 'x-api-key': 'reqres-free-v1' } }
        )
          .then(({data})=>{
            console.log(data);
            localStorage.setItem('token', data.token);
            set(state=>{
              state.token = data.token;
            })
          })
          .catch((error)=>{
            console.error('Login error:', error);
          })
    }
})))    , {
    name: 'auth-storage',
}));