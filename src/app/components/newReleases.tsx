import Link from "next/link";
import Image from "next/image";

const NewReleases = async () => {
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmZDhhODJhMGQ2ZmIyMWEzOTRjNzE3N2U1NTY2M2RjZCIsIm5iZiI6MTczMTQ2OTI3Ny42NDEsInN1YiI6IjY3MzQxZmRkMTJkNzI5MDEwYjkyNDM5NSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.--46RM5KWHVGfkXMvWNEuLFPz3VblvwzFsdlZv2EMVk",
    },
  };
  const filmes = await fetch(
    "https://api.themoviedb.org/3/movie/popular?language=pt-BR",
    options
  );
  const data = await filmes.json();

  return (
    <section className="flex flex-col gap-4">
      <h2 className="font-semibold text-base">Populares</h2>
      <div className="flex gap-4 overflow-x-auto no-scrollbar --moz-scrollbar-none">
        {data.results.map((filme: any) => (
          <Link href={`/filme/${filme.id}`} key={filme.id}>
            <div className="flex flex-col gap-2">
              <div className="min-w-[150px] h-[225px] relative rounded-lg overflow-hidden flex-shrink-0">
                <Image
                  src={`https://image.tmdb.org/t/p/w500${filme.poster_path}`}
                  alt={filme.title}
                  fill
                  className="object-cover"
                />
              </div>
              <span className="text-base">{filme.title}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default NewReleases;
