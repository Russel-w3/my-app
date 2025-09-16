import axios from "axios";
import '@ant-design/v5-patch-for-react-19';
import {message} from "antd";

const api = axios.create({
    baseURL: 'https://68c7ac8f5d8d9f51473287cb.mockapi.io',
    headers: {'Content-Type': 'application/json'},
    timeout: 10_000
})

api.interceptors.response.use(
    (response) => {
        // handle response
        return response;
    },
    (error) => {
        // handle response error
        const {status, data} = error.response;
        if(status === 404){
            //alert(error.message)
            message
                .error(error.message,10_000)
                .then(r => {})
        }
        return Promise.reject(error);
    }
);

export { api }