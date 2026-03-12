import { MovieCard } from './MovieCard';
import { nowShowing } from '../model/mockData';

export const NowShowingSection = () => {
  return (
   <section className="mt-10">
  <div className="mb-4 flex items-center justify-between">
    <h2 className="text-2xl font-semibold">Phim đang chiếu</h2>
    
  </div>

  {/* cho full width, không bọc thêm container hẹp nữa */}
  <div className="flex relative justify-center gap-4 overflow-x-auto pb-2">
    
     <button
      type="button"
      className="
        flex items-center justify-center
        absolute left-0 top-1/2 -translate-y-1/2
        h-12 w-12
        rounded-full bg-black/70 text-white
        shadow-lg shadow-black/50
        hover:bg-black/90
        z-10
      "
    >
     <span className="text-white text-5xl leading-0"> ‹</span>
    </button>

     

    {nowShowing.map((m) => (
      <MovieCard key={m.id} movie={m} />
    ))}

   <button
    type="button"
    className="
      hidden md:flex
      absolute right-0 top-1/2 -translate-y-1/2
      h-12 w-12 items-center justify-center
      rounded-full bg-black/60 text-white
      shadow-lg shadow-black/50
      hover:bg-black/80
      z-10
    "
  >
  <span className="text-5xl leading-0">›</span>
  </button>
    
  </div>
</section>
  );
};
