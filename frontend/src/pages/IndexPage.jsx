import { Link, useRouteLoaderData } from "react-router";
import { useMemo, useEffect } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { ScheduleList } from "../components/ScheduleList";
import { Container } from "../components/Container";
import { FunnelIcon } from "@heroicons/react/24/outline";
import { CATEGORIES } from "../constants/categories";
import { CategoryBadge } from "../components/CategoryBadge";

const IndexPage = () => {
  const { data } = useRouteLoaderData("root-data");

  const allClubIds = useMemo(() => data.clubs.map((c) => c.id), [data.clubs]);

  const [selectedClubs, setSelectedClubs] = useLocalStorage(
    "indexPage:selectedClubs",
    () => allClubIds,
  );

  // data.clubs が更新されたときは、保存されている ID を最新の ID に突き合わせる
  useEffect(() => {
    setSelectedClubs((prev) => {
      if (!Array.isArray(prev)) return allClubIds;
      const clubIdSet = new Set(allClubIds);
      const filtered = prev.filter((id) => clubIdSet.has(id));
      if (
        filtered.length === prev.length &&
        filtered.every((v, i) => v === prev[i])
      )
        return prev;
      return filtered;
    });
  }, [allClubIds, setSelectedClubs]);

  const toggleClub = (id) => {
    setSelectedClubs((prev) =>
      prev.includes(id) ? prev.filter((curr) => curr !== id) : [...prev, id],
    );
  };

  // 表示対象のクラブデータだけを抽出してコンポーネントに渡す
  const filteredClubs = useMemo(
    () => data.clubs.filter((club) => selectedClubs.includes(club.id)),
    [data.clubs, selectedClubs],
  );

  const sortedClubs = useMemo(
    () => [...data.clubs].sort((a, b) => a.yomi.localeCompare(b.yomi)),
    [data.clubs],
  );

  return (
    <Container>
      <div className="flex leading-11 mb-6 justify-center border-b-3 border-gray-200">
        <h1 className="font-bold border-t-3 border-t-blue-600 px-4 bg-blue-50">
          仮入部一覧
        </h1>
        <Link to="/clubs" className="border-t-3 border-t-gray-200 px-4">
          部活一覧
        </Link>
      </div>

      {/* フィルターUIセクション */}
      <section className="bg-blue-50 p-4 rounded mb-6">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <FunnelIcon className="size-6" />
            <h2>絞り込み</h2>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setSelectedClubs(allClubIds)}
              className="text-blue-700 underline"
            >
              すべて選択
            </button>
            <button
              onClick={() => setSelectedClubs([])}
              className="text-blue-700 underline"
            >
              すべて解除
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {CATEGORIES.map((cat) => (
            <div key={cat}>
              <h3 className="text-sm text-gray-600 flex items-baseline gap-1">
                <CategoryBadge category={cat} />
                {cat}
              </h3>
              {sortedClubs
                .filter((c) => c.category === cat)
                .map((club) => (
                  <label
                    key={club.id}
                    className="inline-flex items-baseline gap-1 py-1 pr-3"
                  >
                    <input
                      type="checkbox"
                      checked={selectedClubs.includes(club.id)}
                      onChange={() => toggleClub(club.id)}
                    />
                    {club.name}
                    <span className="text-xs text-gray-600">
                      ({club.schedules?.length || 0}件)
                    </span>
                  </label>
                ))}
            </div>
          ))}
        </div>
      </section>

      {/* 切り出したスケジュール一覧コンポーネントを呼び出し */}
      <section>
        <h2 className="sr-only">絞り込み結果</h2>
        <ScheduleList clubs={filteredClubs} schoolEvents={data.schoolEvents} />
      </section>
    </Container>
  );
};

export { IndexPage };
