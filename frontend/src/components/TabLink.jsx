import { Link } from "react-router";

const TabLink = ({ links = [], activeKey }) => {
  const currentKey = activeKey ?? links[0]?.key ?? links[0]?.href;

  return (
    <div
      role="tablist"
      aria-label="Tabs"
      style={{
        display: "flex",
        gap: 8,
        borderBottom: "1px solid #e5e7eb",
        paddingBottom: 8,
      }}
    >
      {links.map((link) => {
        const key = link.key ?? link.href ?? link.label;
        const isActive = key === currentKey;

        return (
          <Link
            key={key}
            role="tab"
            aria-selected={isActive}
            to={link.href ?? "#"}
            style={{
              padding: "8px 12px",
              borderRadius: 8,
              textDecoration: "none",
              color: isActive ? "#111827" : "#6b7280",
              backgroundColor: isActive ? "#f3f4f6" : "transparent",
              border: isActive ? "1px solid #d1d5db" : "1px solid transparent",
              fontWeight: isActive ? 600 : 500,
            }}
          >
            {link.label}
          </Link>
        );
      })}
    </div>
  );
};

export default TabLink;
