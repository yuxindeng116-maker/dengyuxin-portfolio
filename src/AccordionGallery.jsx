import React, { useState } from "react";
import "./AccordionGallery.css";

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export default function AccordionGallery({
  items,
  defaultIndex = 0,
  accentColor = "#f5faf1",
  overlayColor = "#405748",
  textColor = "#f9fbf7",
  height = 430,
  gap = 10,
  radius = 22,
  expandRatio = 0.5,
  className = "",
  onOpen,
}) {
  const [active, setActive] = useState(clamp(defaultIndex, 0, Math.max(items.length - 1, 0)));
  const ratio = clamp(expandRatio, 0.25, 0.75);
  const expandedGrow = items.length > 1 ? (ratio * (items.length - 1)) / (1 - ratio) : 1;

  const moveActive = (index) => setActive(clamp(index, 0, items.length - 1));

  return (
    <div
      className={`accordion-gallery ${className}`}
      style={{
        "--ag-accent": accentColor,
        "--ag-overlay": overlayColor,
        "--ag-text": textColor,
        "--ag-gap": `${gap}px`,
        "--ag-radius": `${radius}px`,
        height: `${height}px`,
      }}
      role="list"
      aria-label="项目图片材料画廊"
    >
      {items.map((item, index) => {
        const isActive = index === active;
        return (
          <button
            key={`${item.label}-${index}`}
            className={`ag-panel ${isActive ? "ag-panel--active" : ""}`}
            type="button"
            style={{ flexGrow: isActive ? expandedGrow : 1 }}
            onMouseEnter={() => moveActive(index)}
            onFocus={() => moveActive(index)}
            onClick={() => {
              moveActive(index);
              onOpen?.(index);
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") {
                event.preventDefault();
                moveActive((index + 1) % items.length);
              }
              if (event.key === "ArrowLeft") {
                event.preventDefault();
                moveActive((index - 1 + items.length) % items.length);
              }
            }}
            aria-current={isActive ? "true" : undefined}
            aria-label={item.label}
          >
            <span className="ag-panel__frame">
              <span className="ag-panel__media">
                {item.image ? (
                  <img src={item.image} alt={item.alt || item.label} draggable="false" />
                ) : (
                  <span className="ag-panel__placeholder" aria-hidden="true">
                    <small>IMAGE MATERIAL</small>
                    <strong>{String(index + 1).padStart(2, "0")}</strong>
                  </span>
                )}
              </span>
              <span className="ag-panel__overlay" aria-hidden="true" />
            </span>
            <span className="ag-panel__caption" style={{ opacity: isActive ? 1 : 0 }}>
              <span className="ag-panel__bar" />
              <span>
                <strong>{item.label}</strong>
                {item.description && <small>{item.description}</small>}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
