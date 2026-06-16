import Axios from "axios";

const axios = Axios.create({
  // https://learn.codeit.kr/v2/1234/film-reviews
  baseURL: "https://learn.codeit.kr/v2/1234",
});

export default axios;
