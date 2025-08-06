import { Star } from "lucide-react";
import Image from "next/image";

const TopRated = async () => {
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmZDhhODJhMGQ2ZmIyMWEzOTRjNzE3N2U1NTY2M2RjZCIsIm5iZiI6MTczMTQ2OTI3Ny42NDEsInN1YiI6IjY3MzQxZmRkMTJkNzI5MDEwYjkyNDM5NSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.--46RM5KWHVGfkXMvWNEuLFPz3VblvwzFsdlZv2EMVk",
    },
  };
  const filmes = await fetch(
    "https://api.themoviedb.org/3/movie/top_rated?language=pt-BR",
    options
  );
  const data = await filmes.json();

  console.log(data);

  return (
    <section className="flex flex-col gap-4">
      <h2 className="font-semibold text-base">Melhores de Sempre</h2>
      <div className="flex gap-4 overflow-x-auto scrollbar-hidden --moz-scrollbar-none">
        {data.results.map((filme: any) => (
          <div key={filme.id} className="flex flex-col gap-2">
            <div className="min-w-[150px] h-[225px] relative rounded-lg overflow-hidden flex-shrink-0">
              <Image
                src={`https://image.tmdb.org/t/p/w500${filme.poster_path}`}
                alt={filme.title}
                fill
                className="object-cover"
              />
            </div>
            <span className="text-base">{filme.title}</span>
            <span>
              <Star className="inline-block mr-1 mb-1 text-yellow-500" />
              {filme.vote_average.toFixed(1)}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TopRated;
