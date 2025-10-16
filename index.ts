import axios from "axios";

type Character = {
  id: number;
  name: string;
  status: "Alive" | "Dead" | "unknown";
  species: string;
  type: string;
  gender: "Male" | "Female" | "Genderless" | "unknown";
  origin: {
    name: string;
    url: string;
  };
  location: {
    name: string;
    url: string;
  };
  image: string;
  episode: string[];
  url: string;
  created: string; 
};

type Episode = {
  id: number;
  name: string;
  air_date: string;         
  episode: string;          
  characters: string[];     
  url: string;
  created: string;          
};


const getCharacterWithEpisodes= async (id: number)=>{

    const personaje= (await axios.get<Character>(`https://rickandmortyapi.com/api/character/${id}`)).data;


    const ArrayEps= personaje.episode.map( async(url)=>{
        const episodio= (await axios.get<Episode>(url)).data;
        return episodio;
    });

    const arrayFinal= await Promise.all(ArrayEps);

    return {
        ...personaje,
        episode:arrayFinal
    };


}
console.log(await getCharacterWithEpisodes(3));






