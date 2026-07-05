import { Link, useRouteLoaderData } from "react-router";
import { Container } from "../components/Container";
import { CATEGORY_ORDER } from "../constants/categories";
import { CategoryBadge } from "../components/CategoryBadge";
import { ChevronRightIcon } from "@heroicons/react/24/outline";

const ClubListPage = () => {
  const { data } = useRouteLoaderData("root-data");
  const clubs = data.clubs;
  const sorted = [...clubs].sort((a, b) => {
    const catA = CATEGORY_ORDER[a.category] || 99;
    const catB = CATEGORY_ORDER[b.category] || 99;
    if (catA !== catB) return catA - catB;
    return a.yomi.localeCompare(b.yomi);
  });

  const categorizedClubs = sorted.reduce((acc, club) => {
    if (!acc[club.category]) acc[club.category] = [];
    acc[club.category].push(club);
    return acc;
  }, {});

  return (
    <Container>
      <div className="flex leading-11 mb-6 justify-center border-b-3 border-gray-200">
        <Link to="/" className="border-t-3 border-t-gray-200 px-4">
          仮入部一覧
        </Link>
        <h1 className="font-bold border-t-3 border-t-blue-600 px-4 bg-blue-50">
          部活一覧
        </h1>
      </div>
      <p className="text-gray-600">
        以下のリストから気になる部活動を選択すると，その部活動のプロフィールを見ることができます。
      </p>
      {Object.entries(categorizedClubs).map(([category, clubs]) => (
        <div key={category}>
          <div className="flex items-center gap-2 mt-8 mb-1">
            <CategoryBadge category={category} />
            <h2 className="text-xl font-semibold">{category}</h2>
          </div>
          <ul>
            {clubs.map((club) => (
              <li key={club.id} className="border-b border-gray-200">
                <Link
                  to={`/clubs/${club.id}`}
                  className="flex items-center justify-between py-2"
                >
                  {club.name}
                  <ChevronRightIcon className="size-5 text-gray-500" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </Container>
  );
};

export { ClubListPage };
