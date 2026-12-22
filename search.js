import { callApi } from './api-client.js';
export async function searchMovies(query){ return callApi('search-movies',{query});}
