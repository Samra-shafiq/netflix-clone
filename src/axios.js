import axios from "axios";

//base url to make requests to the movie database
const instance = axios.create({
  baseURL: "https://api.themoviedb.org/3",
});

//http://api.themoviedb.org/3/foo-bar?api_key=60b2c010166f6bb2d5359fb1f3c6890d
export default instance;
