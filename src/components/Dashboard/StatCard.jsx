import { TrendingUp, TrendingDown } from "lucide-react";

import "./StatCard.css";

export default function StatCard({
  title,
  value,
  icon: Icon,
  color,
  trend,
  description,
  trendType,
}) {
  return (
    <div className="stat-card">

      {/* Card Header */}

      <div className="stat-card-header">
        <h3 className="stat-card-title">
          {title}
        </h3>

        <div className={`stat-card-icon ${color}`}>
          <Icon size={22} strokeWidth={1.8} />
        </div>
      </div>

      {/* Statistics Value */}

      <div className="stat-card-value">
        {value}
      </div>

      {/* Card Footer */}

      <div className="stat-card-footer">

        {trend && (
          <span className={`stat-trend ${trendType}`}>

            {trendType === "positive" && (
              <TrendingUp size={15} />
            )}

            {trendType === "negative" && (
              <TrendingDown size={15} />
            )}

            {trend}
          </span>
        )}

        {description && (
          <span className="stat-description">
            {description}
          </span>
        )}

      </div>

    </div>
  );
}