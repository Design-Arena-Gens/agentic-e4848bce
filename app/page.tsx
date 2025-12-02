'use client'

import { useState, useEffect } from 'react'

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      const windowHeight = window.innerHeight
      const currentSlide = Math.round(scrollPosition / windowHeight)
      setActiveSlide(currentSlide)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSlide = (index: number) => {
    window.scrollTo({
      top: index * window.innerHeight,
      behavior: 'smooth'
    })
  }

  return (
    <>
      <div className="navigation">
        <div
          className={`nav-dot ${activeSlide === 0 ? 'active' : ''}`}
          onClick={() => scrollToSlide(0)}
        />
        <div
          className={`nav-dot ${activeSlide === 1 ? 'active' : ''}`}
          onClick={() => scrollToSlide(1)}
        />
      </div>

      <div className="slides-container">
        {/* Slide 2 - India's Burger Market */}
        <section className="slide slide-2">
          <div className="slide-content">
            <h1>India&apos;s Burger Market</h1>
            <h2>India QSR & Burger Opportunity</h2>

            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-label">India QSR Market</div>
                <div className="stat-value">₹82,000 Cr → ₹1,50,000 Cr</div>
                <div className="stat-detail">Projected growth by 2030</div>
              </div>

              <div className="stat-card">
                <div className="stat-label">Burger Category Growth</div>
                <div className="stat-value">~20% CAGR</div>
                <div className="stat-detail">Fastest-growing QSR segment</div>
              </div>

              <div className="stat-card">
                <div className="stat-label">Market Domination</div>
                <div className="stat-value">Global Chains</div>
                <div className="stat-detail">No Indian national burger champion exists</div>
              </div>

              <div className="stat-card">
                <div className="stat-label">Market Landscape</div>
                <div className="stat-value">50+ Brands</div>
                <div className="stat-detail">Regional & city-level burger brands</div>
              </div>
            </div>

            <div className="key-insight">
              <div className="insight-label">Single Key Insight</div>
              <div className="insight-text">
                India&apos;s fastest-growing QSR category has no homegrown national leader yet.
              </div>
            </div>
          </div>
        </section>

        {/* Slide 3 - Market Structure = Perfect Roll-Up Opportunity */}
        <section className="slide slide-3">
          <div className="slide-content">
            <h1>Market Structure = Perfect Roll-Up Opportunity</h1>

            <div className="market-points">
              <div className="point-card">
                <div className="point-title">Highly Fragmented</div>
                <div className="point-text">
                  Burger brand landscape with no clear consolidation
                </div>
              </div>

              <div className="point-card">
                <div className="point-title">No Dominant Platform</div>
                <div className="point-text">
                  No Indian player has captured market leadership
                </div>
              </div>

              <div className="point-card">
                <div className="point-title">Inefficient Supply Chains</div>
                <div className="point-text">
                  Fragmented operations leading to cost inefficiencies
                </div>
              </div>

              <div className="point-card">
                <div className="point-title">Scattered Operations</div>
                <div className="point-text">
                  Inconsistent branding and pricing across markets
                </div>
              </div>
            </div>

            <div className="key-insight">
              <div className="insight-label">Investor Insight</div>
              <div className="insight-text">
                Fragmentation → Consolidation → Multiple Expansion → Market Leadership
              </div>
              <div className="formula">
                <div className="formula-item">Fragmentation</div>
                <div className="formula-arrow">→</div>
                <div className="formula-item">Consolidation</div>
                <div className="formula-arrow">→</div>
                <div className="formula-item">Multiple Expansion</div>
                <div className="formula-arrow">→</div>
                <div className="formula-item">Market Leadership</div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
