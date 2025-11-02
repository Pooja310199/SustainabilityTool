"use client";
import React from "react";
import SeverityDot from "../Common/SeverityDot";
import { capitalizeWords } from "../Common/Utils";

export function renderCustomer({
  content, // ✅ corrected param
  index,
  expandedSections,
  setExpandedSections,
  expandedMetrics,
  setExpandedMetrics,
  expandedSources,
  setExpandedSources,
}) {
  if (!content || !content.results) {
    return (
      <p style={{ textAlign: "center", color: "#555" }}>
        No customer results found.
      </p>
    );
  }

  const categoryKey = `cust-cat-${index}`;
  const isExpanded = expandedSections[categoryKey];

  const toggleExpand = () =>
    setExpandedSections((prev) => ({
      ...prev,
      [categoryKey]: !isExpanded,
    }));

  return (
    <div
      key={categoryKey}
      style={{
        border: "1px solid #ddd",
        borderRadius: 8,
        marginBottom: 16,
        backgroundColor: "#fff",
      }}
    >
      {/* CATEGORY HEADER */}
      <div
        onClick={toggleExpand}
        style={{
          cursor: "pointer",
          // background: "#e6f2ff",
          padding: "10px 14px",
          borderRadius: 8,
          display: "flex",
          justifyContent: "space-between",
          fontWeight: 600,
        }}
      >
        <span>
          <SeverityDot level={content.overall_severity} />
          {` `}{capitalizeWords(content.category)}
        </span>
        <span>{isExpanded ? "▲" : "▼"}</span>
      </div>

      {/* CATEGORY CONTENT */}
      {isExpanded && (
        <div style={{ padding: "12px 18px" }}>
          {content.results.map((result, rIndex) => {
            const subKey = `${categoryKey}-sub-${rIndex}`;
            const subOpen = expandedSections[subKey];

            return (
              <div key={subKey} style={{ marginBottom: 12 }}>
                <div
                  onClick={() =>
                    setExpandedSections((prev) => ({
                      ...prev,
                      [subKey]: !subOpen,
                    }))
                  }
                  style={{
                    fontWeight: "600",
                    cursor: "pointer",
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <span>
                    <SeverityDot level={result.overall_severity} />{" "}
                    {result.sub_category}
                  </span>
                  <span>{subOpen ? "▲" : "▼"}</span>
                </div>

                {subOpen && (
                  <div style={{ marginLeft: 20, marginTop: 8 }}>
                    {Object.entries(result.metrics || {}).map(([key, m], i) => (
                      <div key={`${subKey}-m-${i}`} style={{ marginBottom: 10 }}>
                        <strong>{capitalizeWords(key)}:</strong>
                        <br />
                        <strong>Query:</strong> {m.query}
                        <br />
                        <strong>Result:</strong> {m.result}
                        <br />
                        <strong>Reasoning:</strong> {m.reasoning}
                        <br />
                        <strong>Risk Level:</strong> {m.risk_level}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
