import {
  Link,
  Outlet,
  ScrollRestoration,
  useLocation,
  useRouteLoaderData,
} from "react-router";
import { useEffect, useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { Container } from "./Container";
import EngineeringTeamAnimation from "../assets/engineering-team-animation.gif";
import { usePageTracking } from "../hooks/usePageTracking";
import { Logo } from "./Logo";

const RootLayout = () => {
  usePageTracking(); // Google Analytics 用のカスタムフックを呼び出す

  const location = useLocation();
  const { data } = useRouteLoaderData("root-data");

  const allClubIds = data?.clubs ? data.clubs.map((c) => c.id) : [];
  const [knownClubIds, setKnownClubIds] = useLocalStorage(
    "knownClubIds",
    () => allClubIds,
  );
  const [newClubs, setNewClubs] = useState([]);
  const [showNewClubAlert, setShowNewClubAlert] = useState(false);

  useEffect(() => {
    if (!allClubIds.length) return;
    if (!Array.isArray(knownClubIds)) {
      setKnownClubIds(allClubIds);
      return;
    }

    const knownSet = new Set(knownClubIds);
    const added = data.clubs.filter((c) => !knownSet.has(c.id));
    if (added.length > 0) {
      setNewClubs(added);
      setShowNewClubAlert(true);
    }

    // 常に最新の一覧で上書きしておく（次回アクセス時の基準になる）
    setKnownClubIds(allClubIds);
  }, [data, allClubIds, knownClubIds, setKnownClubIds]);

  const HeadingTag = location.pathname === "/" ? "h1" : "div";

  const handleReload = () => {
    window.location.reload();
  };

  return (
    <>
      <header className="py-5">
        <Container>
          {showNewClubAlert && newClubs.length > 0 && (
            <div className="mb-4 rounded bg-yellow-50 border-l-4 border-yellow-400 p-3">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                <div className="flex flex-col gap-1">
                  <p className="text-sm font-medium">
                    このシステムに新しく {newClubs.length}{" "}
                    件の部活動が参加しました
                  </p>
                  <ul className="text-sm list-disc list-inside">
                    {newClubs.slice(0, 5).map((c) => (
                      <li key={c.id}>{c.name}</li>
                    ))}
                    {newClubs.length > 5 && (
                      <li>他 {newClubs.length - 5} 件...</li>
                    )}
                  </ul>
                  <p className="text-sm">
                    新規参加の部活動は，仮入部一覧ページで表示されない場合があります。絞り込みの条件を確認してください。
                  </p>
                </div>
                <div>
                  <button
                    className="text-sm text-blue-700 underline"
                    onClick={() => setShowNewClubAlert(false)}
                  >
                    閉じる
                  </button>
                </div>
              </div>
            </div>
          )}
          <div className="flex items-center justify-between">
            <HeadingTag>
              <Link to="/" className="block w-fit">
                <Logo />
              </Link>
            </HeadingTag>
            <div>
              {data?.lastUpdateAt && (
                <p className="text-xs text-gray-600">
                  最終更新: {new Date(data.lastUpdateAt).toLocaleString()}
                  <br />
                  <button
                    className="text-blue-700 underline"
                    onClick={handleReload}
                  >
                    再読み込み
                  </button>
                </p>
              )}
            </div>
          </div>
        </Container>
      </header>
      <main className="pt-4 pb-12">
        <Outlet />
      </main>
      <footer className="text-sm text-gray-600 bg-blue-50 pt-10 pb-14">
        <Container className="flex flex-col gap-2">
          <Link to="/" className="mb-3 w-fit">
            <Logo />
          </Link>
          <p>
            Copyright © 2026 The Engineering Team of Kunitachi Senior High
            School. All rights reserved.
          </p>
          <p>
            この Web
            サイトは，各部活動の代表者からの情報提供を受けて，エンジニア班が開発・運営しています。
          </p>
          <p className="pt-4 pb-6">
            <Link
              to="/engineering-team"
              className="block text-center underline"
            >
              エンジニア班とは
            </Link>
          </p>
          <figure>
            <img
              src={EngineeringTeamAnimation}
              alt="Engineering Team Animation"
              className="w-80 max-w-full mx-auto"
            />
            <figcaption className="text-center text-sm mt-2">
              ↑エンジニア班のメンバーがプログラミングで作った GIF
              アニメーションです。
            </figcaption>
          </figure>
          <p className="text-xs">
            この Web サイトでは Google Analytics
            を使用してアクセス解析を行っています。
          </p>
        </Container>
      </footer>
      <ScrollRestoration />
    </>
  );
};

export { RootLayout };
