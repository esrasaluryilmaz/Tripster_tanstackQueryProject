import type { FC } from "react";
import { usePlaces } from "../../utils/service";
import { sortOptions } from "../../utils/constants";
import { useSearchParams } from "react-router-dom";

const Filter: FC = () => {
  const { data } = usePlaces();

  const [searchParams, setSearchParams] = useSearchParams();

  // urle parametre ekleyen fonk
  const handleChange = (name: string, value: string) => {
    searchParams.set(name, value);
    setSearchParams(searchParams);
  };

  //urldeki parametreleri sifirla
  const handleReset = () => {
    setSearchParams({});
  };

  // otellerin konumlarindan olusan benzersiz bir dizi olusturur.
  const locations = [...new Set(data?.map((i) => i.location))];

  return (
    <form className="flex flex-col gap-4 lg:gap-10 lg:mt-15 lg:sticky lg:top-10">
      <div className="field">
        <label htmlFor="location">Nereye Gitmek Istiyorsunuz?</label>
        <select
          className="input"
          name="location"
          id="location"
          onChange={(e) => handleChange("location", e.target.value)}
        >
          <option value="">Seçiniz</option>
          {locations?.map((i, key) => (
            <option key={key} value={i}>
              {i}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="title">Konaklama yeri adina gore ara</label>
        <input
          className="input"
          type="text"
          name="location"
          id="title"
          placeholder="orn:Seaside Villa"
          onChange={(e) => handleChange("title", e.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor="sort">Siralama olcutu</label>
        <select
          className="input"
          name="sort"
          id="sort"
          onChange={(e) => handleChange("order", e.target.value)}
        >
          {sortOptions?.map((i, key) => (
            <option key={key} value={i.value}>
              {i.label}
            </option>
          ))}
        </select>

        <button
          type="reset"
          onClick={handleReset}
          className="bg-blue-500 hover:bg-blue-600 transition  text-white cursor-pointer mt-3 p-1 rounded-md"
        >
          Filtreleri Temizle
        </button>
      </div>
    </form>
  );
};

export default Filter;
