import axios from "axios";

const http = axious.create({
    badeURL : "http://192.168.5.6:8000/api",
    headers : {
        Accept : "aplication.json"
    }
})

http.interceptor.request.use(
    (config) => {
        const token  = sessionStorage.getItem("token-bebas")
        
        if(token) {
            config.headers.Authorization = 
        }
    }
)