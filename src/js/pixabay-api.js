import axios from 'axios';

const API_KEY = '59393395-63c32e1808d55d5650d5a429a';
const BASE_URL = '/pixabay-api/api/';
  

export function getImagesByQuery(query) {
  return axios
    .get(BASE_URL, {
      params: {
        key: API_KEY,
        q: query,
        image_type: 'photo',
        orientation: 'horizontal',
        safesearch: true,
      },
    })
    .then(response => response.data);
}