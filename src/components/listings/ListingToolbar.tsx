type ListingToolbarProps = {
  totalCount: number;
};

export function ListingToolbar({ totalCount }: ListingToolbarProps) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-base font-semibold text-on-surface md:text-lg">
        Toplam{" "}
        <span className="font-extrabold text-primary tabular-nums">
          {totalCount}
        </span>{" "}
        İlan Bulundu
      </p>
      <label className="flex flex-wrap items-center gap-3 text-sm text-on-surface-variant md:text-base">
        <span className="font-medium text-on-surface">Sıralama:</span>
        <select
          name="sort"
          className="min-w-[12rem] cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-base font-semibold text-on-surface outline-none transition hover:border-primary/40 focus:border-primary focus:ring-2 focus:ring-primary/20"
          defaultValue="price-asc"
        >
          <option value="price-asc">Fiyata Göre (Artan)</option>
          <option value="price-desc">Fiyata Göre (Azalan)</option>
          <option value="date-desc">Tarihe Göre (Yeni)</option>
          <option value="date-asc">Tarihe Göre (Eski)</option>
        </select>
      </label>
    </div>
  );
}
