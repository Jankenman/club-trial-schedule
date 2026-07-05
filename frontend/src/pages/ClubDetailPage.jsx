import { Link, useNavigate, useParams, useRouteLoaderData } from "react-router";
import { Container } from "../components/Container";
import {
  ArrowTopRightOnSquareIcon,
  AtSymbolIcon,
  HashtagIcon,
} from "@heroicons/react/16/solid";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import { ScheduleList } from "../components/ScheduleList";
import { CategoryBadge } from "../components/CategoryBadge";

const ClubDetailPage = () => {
  const navigate = useNavigate();
  const { clubId } = useParams();
  const { data } = useRouteLoaderData("root-data");
  const clubData = data.clubs.find((c) => c.id === clubId);

  if (!clubData) {
    return (
      <Container>
        <h1 className="text-2xl font-bold">部活が見つかりませんでした</h1>
        <p className="mt-4">
          お探しの部活は存在しないか、データがまだ登録されていない可能性があります。
        </p>
      </Container>
    );
  }

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/"); // 履歴がなければトップへ
    }
  };

  return (
    <Container>
      <div className="flex justify-between">
        <button
          onClick={handleBack}
          className="text-blue-700 flex items-center gap-1"
        >
          <ArrowLeftIcon className="size-5" />
          戻る
        </button>
        <Link to="/clubs" className="text-blue-700 underline">
          部活一覧へ
        </Link>
      </div>

      <div className="mt-8 flex items-center gap-2">
        <h1 className="font-bold text-2xl">{clubData.name}</h1>
      </div>

      <div className="flex items-center gap-1 mt-2 text-gray-600 text-sm">
        <AtSymbolIcon className="size-4" />
        {clubData.id}
      </div>
      <div className="flex items-center gap-1 mt-2 text-gray-600 text-sm">
        <HashtagIcon className="size-4" />
        <CategoryBadge category={clubData.category} />
        {clubData.category}
      </div>

      {clubData.instagram && (
        <a
          href={clubData.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-orange-700 text-white px-3 py-1 rounded inline-flex items-center gap-1 mt-4"
        >
          Instagram
          <ArrowTopRightOnSquareIcon className="size-4" />
        </a>
      )}

      {clubData.description && (
        <div className="mt-4 bg-blue-50 p-4 rounded whitespace-pre-wrap">
          <p>{clubData.description}</p>
        </div>
      )}

      <div className="mt-6">
        <ScheduleList clubs={[clubData]} itemTitleIsDate={true} />
      </div>
    </Container>
  );
};

export { ClubDetailPage };
