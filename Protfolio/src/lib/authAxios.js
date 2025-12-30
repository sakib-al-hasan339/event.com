// authAxios.js
import axios from "axios";

let authAxios = axios.create({
  baseURL: "http://localhost:8010/api/auth/"
});

export default authAxios;
