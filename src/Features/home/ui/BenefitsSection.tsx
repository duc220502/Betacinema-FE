export const BenefitsSection = () => {
  return (
    <section className="mt-12">
  {/* wrapper glass mờ để section nổi bật hơn */}
  <div
    className="
      rounded-3xl bg-white/5 backdrop-blur-xl
      border border-white/5
      px-6 py-6 md:px-8 md:py-7
      shadow-[0_18px_55px_rgba(0,0,0,0.55)]
    "
  >
    {/* tiêu đề section */}
    <div className="mb-6 flex flex-col gap-1 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="text-xl uppercase tracking-[0.25em] text-primary">
          Lợi ích
        </p>
        <h2 className="text-xl md:text-2xl font-semibold text-white mt-3.5">
          Đặt vé tại Betacinema có gì khác?
        </h2>
      </div>
      <p className="text-xs md:text-sm text-slate-300 max-w-md">
        Tối ưu trải nghiệm mua vé online, giữ chỗ nhanh, nhiều ưu đãi cho thành viên.
      </p>
    </div>

    {/* 2 card lợi ích */}
    <div className="grid gap-4 md:grid-cols-2">
      {/* card 1 */}
      <div
        className="
          rounded-3xl bg-card-bg/90
          px-6 py-5
          shadow-md shadow-black/40
          border border-white/5
          hover:bg-card-bg/100 transition-colors
        "
      >
        <div className="mb-3 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-red-600 shadow-inner shadow-black/60">
            🔥
          </div>
          <div>
            <h3 className="text-base md:text-lg font-semibold text-white">
              Hỗ trợ đặt vé trên toàn quốc
            </h3>
            <p className="text-[11px] uppercase tracking-[0.12em] text-slate-400 mt-1.5">
              Nhanh – tiện – không xếp hàng
            </p>
          </div>
        </div>
        <p className="text-sm text-slate-300 leading-relaxed">
          Mua vé trực tuyến dễ dàng tại các rạp trên toàn quốc, chọn chỗ ngồi yêu thích
          và thanh toán chỉ trong vài bước.
        </p>
      </div>

      {/* card 2 */}
      <div
        className="
          rounded-3xl bg-card-bg/90
          px-6 py-5
          shadow-md shadow-black/40
          border border-white/5
          hover:bg-card-bg/100 transition-colors
        "
      >
        <div className="mb-3 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary shadow-inner shadow-black/60">
            ▬
          </div>
          <div>
            <h3 className="text-base md:text-lg font-semibold text-white">
              Thành viên Beta
            </h3>
            <p className="text-[11px] uppercase tracking-[0.12em] text-slate-400 mt-1.5">
              Ưu đãi cho khách hàng thân thiết
            </p>
          </div>
        </div>
        <p className="text-sm text-slate-300 leading-relaxed">
          Tích điểm theo từng vé, nhận ưu đãi giảm giá, suất chiếu đặc biệt và quà tặng
          dành riêng cho thành viên Beta.
        </p>
      </div>
    </div>
  </div>
</section>
  );
};
