import axiosInstance from "../axios";

const sendMsg = async (data) => {
    try{
        const msg = await axiosInstance.post("/contact-us/send", data);

        if(!msg) return [ "Unable to send message", false ];

        // console.log(msg);

        return [ msg.data.msg, true ];
    } catch(err) {
        console.log(err.response);
        return [ "An error occured", false ];
    }
}

export { sendMsg }
