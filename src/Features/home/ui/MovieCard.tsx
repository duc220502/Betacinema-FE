import type { Movie } from '../model/types';

interface Props {
  movie: Movie;
}

export const MovieCard = ({ movie }: Props) => {
  return (
    <div className="flex w-[190px] flex-col gap-2 rounded-3xl bg-card-bg p-2 shadow-md shadow-black/50">
      <div className="relative overflow-hidden rounded-3xl">
        <img
          src={movie.posterUrl}
          alt={movie.title}
          className="aspect-2/3 w-full object-cover"
        />
        {movie.badge && (
          <span className="absolute right-2 top-2 rounded-full bg-black/70 px-2 py-0.5 text-[11px] font-semibold">
            {movie.badge}
          </span>
        )}
      </div>

      <div className="space-y-1 px-1 text-center">
        <h3 className="text-xl font-semibold leading-snug mt-3.5">{movie.title}</h3>
        {movie.genres && (
          <p className="text-[11px] text-slate-300">{movie.genres}</p>
        )}
        <p className="text-[11px] text-slate-400">{movie.duration}</p>
      </div>

      <button className="mt-1 w-full rounded-xl bg-primary py-2 text-xl font-semibold text-white hover:bg-primary-soft ">
        Đặt vé
      </button>
    </div>
  );
};
