import axios, { type AxiosInstance } from "axios";

export default class Service {
  protected axiosInstace: AxiosInstance;

  constructor(){
    this.axiosInstace = axios.create({
        baseURL: import.meta.env.VITE_BASE_URL
    })
  }
  
}
