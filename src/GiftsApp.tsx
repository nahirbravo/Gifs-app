import { useState } from 'react';

import { GifList } from './gifs/GifList'
import { PreviousSearches } from './gifs/PreviousSearches';

import { CustomHeader } from './shared/components/CustomHeaders';
import { SearchBar } from './shared/components/SearchBar';

import { getGifsByQuery } from './gifs/actions/get-gifs-by-query.action';
import type { Gif } from './gifs/interfaces/gif.interface';
import { useGifs } from './gifs/hooks/useGifs';

export const GifsApp = () => {
  // const [gifs, setGifs] = useState<Gif[]>([]);
  // const [previousTerms, setPreviousTerms] = useState<string[]>([]);

  // const handleTermClicked = (term: string) => {
  //   handleSearch(term);
  // };

  // const handleSearch = async (query: string = '') => {
  //   query = query.trim().toLowerCase();

  //   if (query.length === 0) return;

  //   // Siempre hacer la búsqueda
  //   const gifs = await getGifsByQuery(query);
  //   setGifs(gifs);

  //   // Actualizar términos previos solo si no existe
  //   if (!previousTerms.includes(query)) {
  //     setPreviousTerms([query, ...previousTerms].slice(0, 8));
  //   }
  // };

  const { gifs, previousTerms, handleSearch, handleTermClicked } = useGifs()

  

  return (
    <>
      {/* Header */}
      <CustomHeader
        title="Buscador de Gifs"
        description="Descubre y comparte el Gif perfecto"
      />

      {/* Search */}
      <SearchBar placeholder="Busca lo que quieras" onQuery={handleSearch} />

      {/* Búsquedas previas */}
      <PreviousSearches
        searches={previousTerms}
        onLabelClicked={handleTermClicked}
      />

      {/* Gifs */}
      <GifList gifs={gifs} />
    </>
  );
};