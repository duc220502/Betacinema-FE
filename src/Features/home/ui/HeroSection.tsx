import HeroBanner from "../../../assets/images/HeroBanner.png"
export const HeroSection = () => {
  return (
    <section className="relative overflow-hidden rounded-4xl text-white">
      <div
      className="relative w-full h-[590px] bg-cover bg-center rounded-3xl overflow-hidden"
      style={{ backgroundImage: `url(${HeroBanner})` }}
    >
        <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/40 to-black/10" />

        <div className="relative z-10 max-w-2xl rounded-3xl bg-black/45   top-60 left-20 flex flex-col justify-center px-8 py-7 md:px-10 md:py-8 backdrop-blur-md shadow-xl shadow-black/60">
          <h1 className="text-[2.4rem] md:text-[3rem] lg:text-[3.2rem] font-extrabold leading-tight text-white ">
            Thế giới điện ảnh
            <br />
            trong túi bạn
          </h1>
          <p className="mb-6 text-xl text-slate-200 mt-7 ">
            Hỗ trợ đặt vé trên toàn quốc. Nhanh chóng,
            <br />
            tiện lợi với những bước đơn giản.
          </p>

          <div className="flex flex-wrap gap-3 mt-7 pb-2.5">
            <button className="btn-primary text-xl ml-3">Đặt vé ngay</button>
            <button className="btn-secondary text-xl ml-5">Xem phim đang chiếu</button>
          </div>

        </div>
      </div>
    </section>
  );
};


