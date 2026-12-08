import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { blogs } from '../data/portfolioData'

const SCROLL_STEP_PX = 340

function BlogCard({ blog }) {
  const hasExternalLink = Boolean(blog.link && blog.link !== '#')

  const imageElement = (
    <img
      src={blog.image}
      alt={`${blog.title} banner`}
      loading="lazy"
      draggable={false}
      className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105 group-focus-visible:scale-105"
    />
  )

  return (
    <li className="flex w-72 shrink-0 flex-col rounded-2xl border border-slate-300/25 bg-[#1b073d]/75 p-5 shadow-lg backdrop-blur-[2px] sm:w-80 sm:p-6">
      <h3 className="mb-2 text-lg font-bold leading-snug text-[#f9f9f9]">
        {blog.title}
      </h3>

      <p className="mb-5 text-sm leading-relaxed text-[#f9f9f9]/90">
        {blog.description}
      </p>

      {hasExternalLink ? (
        <a
          href={blog.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Read blog post: ${blog.title}`}
          className="group mt-auto block overflow-hidden rounded-lg border border-slate-300/20"
        >
          {imageElement}
        </a>
      ) : (
        <div className="group mt-auto overflow-hidden rounded-lg border border-slate-300/20">
          {imageElement}
        </div>
      )}
    </li>
  )
}

function BlogSection() {
  const carouselRef = useRef(null)
  const dragStateRef = useRef({
    isDown: false,
    startX: 0,
    scrollLeft: 0,
    hasDragged: false,
  })
  const [isDragging, setIsDragging] = useState(false)

  const handleMouseDown = (event) => {
    if (event.button !== 0 || !carouselRef.current) return

    dragStateRef.current = {
      isDown: true,
      startX: event.pageX - carouselRef.current.offsetLeft,
      scrollLeft: carouselRef.current.scrollLeft,
      hasDragged: false,
    }
    setIsDragging(true)
  }

  const handleMouseMove = (event) => {
    if (!dragStateRef.current.isDown || !carouselRef.current) return

    event.preventDefault()
    const currentX = event.pageX - carouselRef.current.offsetLeft
    const deltaX = currentX - dragStateRef.current.startX

    if (Math.abs(deltaX) > 5) {
      dragStateRef.current.hasDragged = true
    }

    const walk = deltaX * 1.5
    carouselRef.current.scrollLeft = dragStateRef.current.scrollLeft - walk
  }

  const stopDragging = () => {
    dragStateRef.current.isDown = false
    setIsDragging(false)
  }

  const handleClickCapture = (event) => {
    if (dragStateRef.current.hasDragged) {
      event.preventDefault()
      dragStateRef.current.hasDragged = false
    }
  }

  const scrollCarousel = (direction) => {
    if (!carouselRef.current) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    carouselRef.current.scrollBy({
      left: direction * SCROLL_STEP_PX,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  }

  const handleCarouselKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      scrollCarousel(-1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      scrollCarousel(1)
    }
  }

  return (
    <section
      id="blog"
      aria-labelledby="blog-heading"
      className="mx-auto max-w-5xl px-4 py-12 md:py-16"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2
          id="blog-heading"
          className="text-3xl font-bold tracking-tight text-[#f9f9f9] sm:text-4xl"
        >
          Blog
        </h2>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollCarousel(-1)}
            aria-label="Scroll blog posts left"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-300/30 bg-[#1b073d]/80 text-[#f9f9f9] transition-colors hover:border-[#cb41c6] hover:bg-[#270d54]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => scrollCarousel(1)}
            aria-label="Scroll blog posts right"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-300/30 bg-[#1b073d]/80 text-[#f9f9f9] transition-colors hover:border-[#cb41c6] hover:bg-[#270d54]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={carouselRef}
        tabIndex={0}
        role="region"
        aria-label="Blog posts carousel"
        onMouseDown={handleMouseDown}
        onMouseLeave={stopDragging}
        onMouseUp={stopDragging}
        onMouseMove={handleMouseMove}
        onClickCapture={handleClickCapture}
        onKeyDown={handleCarouselKeyDown}
        className={`blog-carousel overflow-x-auto pb-4 select-none ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        <ul className="flex w-max gap-4">
          {blogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </ul>
      </div>
    </section>
  )
}

export default BlogSection