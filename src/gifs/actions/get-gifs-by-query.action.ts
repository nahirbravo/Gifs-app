import  {giphyApi}  from '../../api/giphy.api';
import type {GiphySearchResponse}  from '../interfaces/giphy-response-interface';
import type { Gif } from '../interfaces/gif.interface';

export const getGifsByQuery = async (query: string): Promise<Gif[]> => {
  try {
    const { data } = await giphyApi.get<GiphySearchResponse>('/search', {
      params: {
        q: query,
        limit: 10,
      },
    });

    const gifs: Gif[] = data.data.map((gif) => ({
      id: gif.id,
      title: gif.title,
      url: gif.images.original.url,
      width: Number(gif.images.original.width),
      height: Number(gif.images.original.height),
    }));

    return gifs;
  } catch (error) {
    console.error('Error fetching gifs:', error);
    return [];
  }
};