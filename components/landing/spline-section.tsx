'use client'

import Spline from '@splinetool/react-spline'

export function SplineSection() {
  return (
    <section className="relative bg-black">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="rounded-xl overflow-hidden border border-white/10">
          <div className="aspect-[16/9] w-full">
            <Spline scene="https://prod.spline.design/KLNbHwXzK95GI80V/scene.splinecode" />
          </div>
        </div>
      </div>
    </section>
  )
}


