import axios from "axios";

// Connect to your local backend server
const API = axios.create({ baseURL: "http://localhost:8080" });

// PRODUCT ROUTES
export const fetch_AllProducts = () => API.get("/api/products/getAllProducts");

export const Add_to_cart = (id, userID) =>
  API.post(`/api/products/addToBag/${id}`, { userID });

export const get_all_cart = (id) =>
  API.get(`/api/products/getAllCart/${id}`);

export const set_quantity = (id, quant) =>
  API.patch(`/api/products/setQuantity/${id}`, { quant });

export const delete_item = (id) =>
  API.delete(`/api/products/cart/${id}`);

