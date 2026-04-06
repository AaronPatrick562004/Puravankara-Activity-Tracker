"use client"

import { Sparkles, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function HeroSection() {
  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        minHeight: "100vh",
      }}
    >
      {/* Background Layer */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom right, #f0fdf4, #dcfce7)",
          zIndex: 0,
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "4rem 1rem",
          textAlign: "center",
        }}
      >
        {/* Badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            padding: "0.5rem 1rem",
            borderRadius: "9999px",
            background: "#dcfce7",
            marginBottom: "1.5rem",
          }}
        >
          <Sparkles style={{ height: "1rem", width: "1rem", color: "#15803d" }} />
          <span
            style={{
              fontSize: "0.875rem",
              fontWeight: 500,
              color: "#15803d",
            }}
          >
            Since 1975 | Building a Greener Tomorrow
          </span>
        </div>

        {/* Title */}
        <h1
          style={{
            fontSize: "clamp(2rem, 5vw, 3.75rem)",
            fontWeight: "bold",
            color: "#111827",
            marginBottom: "0.5rem",
            lineHeight: "1.2",
          }}
        >
          Puravankara{" "}
          <span style={{ color: "#15803d" }}>Activity Tracker</span>
        </h1>

        {/* Description */}
        <p
          style={{
            marginTop: "1rem",
            fontSize: "1.125rem",
            color: "#4b5563",
            maxWidth: "42rem",
            marginLeft: "auto",
            marginRight: "auto",
            lineHeight: "1.6",
          }}
        >
          Track and monitor sustainability initiatives across Puravankara
          communities. Log activities, measure impact, and build greener
          neighborhoods together.
        </p>

        {/* Buttons */}
        <div
          style={{
            marginTop: "2rem",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "1rem",
          }}
        >
          {/* Primary Button */}
          <Link
            href="/track-activity"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem",
              padding: "0.75rem 1.5rem",
              backgroundColor: "#15803d",
              color: "#ffffff",
              fontWeight: 500,
              borderRadius: "9999px",
              textDecoration: "none",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#166534"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#15803d"
            }}
          >
            Track Activity
            <ArrowRight style={{ height: "1rem", width: "1rem" }} />
          </Link>

          {/* Secondary Button (FIXED) */}
          <Link
            href="/impact"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem",
              padding: "0.75rem 1.5rem",
              backgroundColor: "#ffffff", // ✅ FIX
              border: "2px solid #15803d",
              color: "#15803d",
              fontWeight: 500,
              borderRadius: "9999px",
              textDecoration: "none",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#f0fdf4"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#ffffff"
            }}
          >
            View Impact
            <ArrowRight style={{ height: "1rem", width: "1rem" }} />
          </Link>
        </div>
      </div>
    </section>
  )
}