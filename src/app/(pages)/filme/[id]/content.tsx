import clsx from "clsx";
import { Calendar1Icon, Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
// import { useParams } from "next/navigation";
import { BiMovie } from "react-icons/bi";
import { BsYoutube } from "react-icons/bs";
import { FaRegClock, FaUserTie } from "react-icons/fa";

type Props = {
  params: { id: string };
};

const FilmeById = async ({ params }: Props) => {
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmZDhhODJhMGQ2ZmIyMWEzOTRjNzE3N2U1NTY2M2RjZCIsIm5iZiI6MTczMTQ2OTI3Ny42NDEsInN1YiI6IjY3MzQxZmRkMTJkNzI5MDEwYjkyNDM5NSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.--46RM5KWHVGfkXMvWNEuLFPz3VblvwzFsdlZv2EMVk",
    },
  };
  const filmes = await fetch(
    `https://api.themoviedb.org/3/movie/${params.id}?language=pt-BR`,
    options
  );
  const credits = await fetch(
    `https://api.themoviedb.org/3/movie/${params.id}/credits?language=pt-BR`,
    options
  );
  const video = await fetch(
    `https://api.themoviedb.org/3/movie/${params.id}/videos`,
    options
  );
  const data = await filmes.json();
  const creditsData = await credits.json();
  const videoData = await video.json();

  console.log(videoData);

  const videoUrl = videoData.results.find(
    (video: { site: string; type: string }) =>
      video.site === "YouTube" && video.type === "Trailer"
  );

  return (
    <section className="p-3">
      <div className="w-full bg-gradient-to-b from-white to-white/0 h-fit rounded-2xl p-3">
        <div className="w-full h-[150px] relative opacity-70">
          <Image
            src={`https://image.tmdb.org/t/p/w500${data.backdrop_path}`}
            alt={data.title}
            layout="fill"
            objectFit="cover"
            className="rounded-2xl"
          />
        </div>
        <div className="flex items-center gap-4">
          <Image
            src={`https://image.tmdb.org/t/p/w500${data.poster_path}`}
            alt={data.title}
            width={150}
            height={250}
            objectFit="cover"
            className="rounded-2xl -mt-10 z-10 ml-8"
          />
          <div className="flex flex-col gap-4">
            <div className="font-semibold">{data.title}</div>
            <div className="mt-2 flex items-center gap-2">
              <BiMovie />
              <span className="text-sm font-bold">
                <span className="font-light text-white/50">Dirigido por</span>{" "}
                {
                  creditsData.crew.find(
                    (member: { job: string; name: string }) =>
                      member.job === "Director"
                  )?.name
                }
              </span>
            </div>
            <div className="flex w-ful items-center gap-1">
              <FaUserTie />
              {data.production_companies.map(
                (company: { name: string }, index: number) => (
                  <span
                    key={index}
                    className="text-[8px] font-light w-fit text-white/50"
                  >
                    {company.name}
                    {index < data.production_companies.length - 1 ? ", " : ""}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-8 mt-4  text-white/75 w-full justify-center">
          <div className="flex items-center gap-2 text-base ">
            <FaRegClock size={16} /> {data.runtime} minutos
          </div>
          <div className="flex items-center gap-2 text-base ">
            <Calendar1Icon size={16} />{" "}
            {new Date(data.release_date).toLocaleDateString("pt-BR", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 mt-4">
        <Link
          href={`${data.homepage ? data.homepage : "#"}`}
          className={clsx(
            "bg-gradient-to-b from-white/50 to-white/20 text-white px-4 py-2 rounded-2xl flex text-sm items-center gap-2 mt-4 w-fit text-center",
            data.homepage ? "" : "cursor-not-allowed opacity-50"
          )}
          target="_blank"
        >
          <BiMovie /> {data.homepage ? "Assistir Filme" : "Link não disponível"}
        </Link>
        <Link
          href={`https://www.youtube.com/watch?v=${
            videoUrl ? videoUrl.key : ""
          }`}
          className={clsx(
            "bg-gradient-to-b from-white/50 to-white/20 text-white px-4 py-2 rounded-2xl flex text-sm items-center gap-2 mt-4 w-fit text-center",
            videoUrl ? "" : "cursor-not-allowed opacity-50"
          )}
          target="_blank"
        >
          <BsYoutube fill="red" />{" "}
          {data.homepage ? "Assistir Trailer" : "Link não disponível"}
        </Link>{" "}
        <Link
          href={`${data.homepage ? data.homepage : "#"}`}
          className={clsx(
            "bg-gradient-to-b from-white/50 to-white/20 text-white px-4 py-2 rounded-2xl flex text-sm items-center gap-2 mt-4 w-fit text-center",
            data.homepage ? "" : "cursor-not-allowed opacity-50"
          )}
          target="_blank"
        >
          <Heart fill="red" />
        </Link>
      </div>
      <div>
        <h2 className="font-semibold text-lg mt-4">Sinopse</h2>
        <p className="text-sm text-white/75 mt-2 text-justify">
          {data.overview
            ? data.overview
            : "Sinopse não disponível para este filme."}
        </p>
      </div>
      <div>
        <h2 className="font-semibold text-lg mt-4">Elenco</h2>
        <div className="flex gap-4 overflow-x-auto no-scrollbar --moz-scrollbar-none">
          {creditsData.cast
            .filter(
              (actor: { profile_path: string | null }) =>
                actor.profile_path !== null
            )
            .map(
              (
                actor: { name: string; profile_path: string },
                index: number
              ) => (
                <div
                  key={index}
                  className="flex flex-col items-center mt-4 min-w-[100px]
                  "
                >
                  <div className="w-[100px] h-[100px] rounded-full overflow-hidden flex-shrink-0 mb-2 flex items-center justify-center">
                    <Image
                      src={`https://image.tmdb.org/t/p/w500${actor.profile_path}`}
                      alt={actor.name}
                      width={100}
                      height={100}
                      className="object-cover rounded-full"
                    />
                  </div>
                  <span className="text-sm font-semibold text-center w-full">
                    {actor.name}
                  </span>
                </div>
              )
            )}
        </div>
      </div>
      <div>
        <h2 className="font-semibold text-lg mt-4">Equipe</h2>
        <div className="flex gap-4 overflow-x-auto no-scrollbar --moz-scrollbar-none">
          {creditsData.crew
            .filter(
              (actor: { profile_path: string | null }) =>
                actor.profile_path !== null
            )
            .map(
              (
                actor: { name: string; profile_path: string },
                index: number
              ) => (
                <div
                  key={index}
                  className="flex flex-col items-center mt-4 min-w-[100px] mb-26
                  "
                >
                  <div className="w-[100px] h-[100px] rounded-full overflow-hidden flex-shrink-0 mb-2 flex items-center justify-center">
                    <Image
                      src={`https://image.tmdb.org/t/p/w500${actor.profile_path}`}
                      alt={actor.name}
                      width={100}
                      height={100}
                      className="object-cover rounded-full"
                    />
                  </div>
                  <span className="text-sm font-semibold text-center w-full">
                    {actor.name}
                  </span>
                </div>
              )
            )}
        </div>
      </div>
    </section>
  );
};

export default FilmeById;
