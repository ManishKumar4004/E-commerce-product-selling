
import axios from 'axios';

const API_URL = "http://localhost:8080";

export const savepost = async (data)=>{
    try{
    return await axios.post(`${API_URL}/posts`,data);
    } catch (error){
        console.log("Error",error.message);
        return error.response.data;
    }
} 

export const getAllPosts = async () => {
    try {
        const response = await axios.get(`${API_URL}/posts`); // check endpoint
        return response; // or response.data, if you want to simplify AllPosts.jsx
    } catch (error) {
        console.log("Error in getAllPosts:", error.message);
        return { data: [] }; // return empty array to avoid crashes
    }
};