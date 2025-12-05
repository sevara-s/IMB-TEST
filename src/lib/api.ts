import axios from "axios"
import { API } from "./getEnv"


export const api = axios.create({baseURL:API})


 