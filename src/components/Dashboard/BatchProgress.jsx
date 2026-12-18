import "./BatchProgress.css";

export default function BatchProgress({ data }) {
  return (
    <div className="batch-progress-list">
      {data.map((item) => (
        <div className="batch-progress-item" key={item.id}>
          <div className="batch-progress-header">
            <div className="batch-info">
              <h4>{item.course}</h4>
              <p>{item.batch}</p>
            </div>

            <span
              className="batch-percentage"
              style={{ color: item.color }}
            >
              {item.progress}%
            </span>
          </div>

          <div className="batch-progress-track">
            <div
              className="batch-progress-fill"
              style={{
                width: `${item.progress}%`,
                backgroundColor: item.color,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}