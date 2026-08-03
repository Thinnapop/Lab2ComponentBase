import axios from 'axios'
const apiClient = axios.create({
    baseURL: 'https://my-json-server.typicode.com/Thinnapop/MockData2/events',
    withCredentials: false,
    headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json'
    }
})
const studentAPI = axios.create({
    baseURL: 'https://dv-student-backend-2019.appspot.com/students',
    withCredentials: false,
    headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json'
    }
})
export default {
    getEvents(perPage:number, page:number){
        return apiClient.get('?_limit=' +perPage+ '&_page=' + page)
    },
    getEvent(id:number){
        return apiClient.get('/'+id)
    }
}
