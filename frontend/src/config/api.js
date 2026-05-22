export const API_BASE_URL = "";

export const API_ENDPOINTS = {
  POST_BOOKINGS: () => API_BASE_URL + "/api/bookings",
  GET_BOOKINGS: () => API_BASE_URL + "/api/bookings",
  PUT_BOOKINGS_ID: (id) => API_BASE_URL + "/api/bookings/" + id + "",
  DELETE_BOOKINGS_ID: (id) => API_BASE_URL + "/api/bookings/" + id + ""
};
