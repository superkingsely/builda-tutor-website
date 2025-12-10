import axiosInstance from "../axios";

const test = async (data) => {
    try{
        const response = await axiosInstance.post("/personality/check", data);
        return response.data;
    } catch(err) { 
        console.log(err);
    }
}

export {
    test
}
