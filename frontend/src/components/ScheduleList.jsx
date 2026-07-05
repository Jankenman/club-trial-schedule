// ScheduleList.jsx
import { AcademicCapIcon } from "@heroicons/react/24/outline";
import { useMemo } from "react";
import { Link } from "react-router";
import { CategoryBadge } from "./CategoryBadge";
import { CATEGORY_ORDER } from "../constants/categories";

// --- 内部用ユーティリティ ---
const formatDate = (iso) => {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso; // 無効な日付の場合そのまま返す
  const weekday = ["日", "月", "火", "水", "木", "金", "土"][d.getDay()];
  return `${d.getMonth() + 1}月${d.getDate()}日 (${weekday})`;
};

const formatTime = (iso) => {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso; // 無効な日付の場合そのまま返す
  return d.toLocaleTimeString("ja-JP", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

// --- 個別アイテムの表示 ---
const ScheduleItem = ({ item, itemTitleIsDate = false }) => {
  if (item.type === "school") {
    return (
      <li className="flex gap-2 items-center text-gray-600">
        <AcademicCapIcon className="size-6" /> {item.summary}
      </li>
    );
  }

  return (
    <li>
      <details className="py-2 border-b border-gray-200">
        <summary>
          <div className="inline-flex items-center gap-2">
            {!itemTitleIsDate && <CategoryBadge category={item.category} />}
            <strong>
              {itemTitleIsDate ? formatDate(item.date) : item.clubName}
            </strong>
            <div className="font-sm text-gray-600">{item.summary}</div>
          </div>
        </summary>
        <div className="py-3">
          <dl className="flex flex-col gap-2">
            <div>
              <dt className="text-sm text-gray-600">集合場所</dt>
              <dd>{item.meetingPlace}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-600">集合時刻</dt>
              <dd>{formatTime(item.meetingTime)}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-600">活動場所</dt>
              <dd>{item.activityPlace}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-600">その他</dt>
              <dd className="whitespace-pre-wrap">{item.notes}</dd>
            </div>
          </dl>

          <Link
            to={`/clubs/${item.clubId}`}
            className="text-blue-700 underline mt-2 inline-block"
          >
            {item.clubName}のプロフィールを見る
          </Link>
        </div>
      </details>
    </li>
  );
};

// --- メインコンポーネント ---
const ScheduleList = ({
  clubs = [],
  schoolEvents = [],
  itemTitleIsDate = false,
}) => {
  const groupedSchedules = useMemo(() => {
    // 1. フラット化
    const clubSchedules = clubs.flatMap((club) =>
      club.schedules.map((s) => ({
        ...s,
        type: "club",
        clubName: club.name,
        clubId: club.id,
        yomi: club.yomi,
        category: club.category,
      })),
    );

    const events = schoolEvents.map((ev) => ({ ...ev, type: "school" }));

    // 2. 日付ソート
    const allItems = [...clubSchedules, ...events].sort(
      (a, b) => new Date(a.date) - new Date(b.date),
    );

    // 3. グループ化
    const groups = allItems.reduce((acc, item) => {
      const key = formatDate(item.date);
      if (!acc[key]) acc[key] = [];
      acc[key].push(item);
      return acc;
    }, {});

    // 4. 日付内の詳細ソート
    Object.values(groups).forEach((dayItems) => {
      dayItems.sort((a, b) => {
        if (a.type !== b.type) return a.type === "school" ? -1 : 1; // 学校行事を優先
        if (a.type === "school") return 0;
        const orderA = CATEGORY_ORDER[a.category] ?? 999;
        const orderB = CATEGORY_ORDER[b.category] ?? 999;
        return orderA !== orderB
          ? orderA - orderB
          : a.yomi.localeCompare(b.yomi, "ja");
      });
    });

    return groups;
  }, [clubs, schoolEvents]);

  if (Object.keys(groupedSchedules).length === 0) {
    return <p>予定はありません。</p>;
  }

  return (
    <div>
      {Object.entries(groupedSchedules).map(([date, items]) => (
        <div key={date}>
          {!itemTitleIsDate && (
            <h3 className="mt-6 pt-5 pb-3 font-bold text-lg border-b border-gray-200 sticky top-0 bg-white">
              {date}
            </h3>
          )}
          <ul>
            {items.map((item, idx) => (
              <ScheduleItem
                key={`${date}-${idx}`}
                item={item}
                itemTitleIsDate={itemTitleIsDate}
              />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export { ScheduleList };
