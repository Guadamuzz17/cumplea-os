"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, BookOpen } from "lucide-react"

const pages = [
  {
    chapter: "I",
    title: "La chica de los mil mundos",
    text: `Había una vez una chica llamada Pamela, que encontraba universos enteros entre las páginas de sus libros.\n\nCada mañana, antes de que el sol terminara de despertar, ella ya vivía su primera aventura del día —a veces en un castillo lejano, a veces en una cafetería.\n\nSus ojos brillaban con cada historia de amor que sus manos sostenían con delicadeza.`,
    photo: "/images/foto1.jpeg",
  },
  {
    chapter: "II",
    title: "Fuerza y Pasión",
    text: `Pero Pamela no solo era de mundos imaginarios.\n\nCada tarde, con la misma determinación de sus heroínas favoritas, ella transformaba su fuerza interior en fuerza real.\n\nEl gimnasio era su otro santuario — donde el sudor se mezclaba con la disciplina, y cada repetición era una página más de su propia historia.\n\nRomance en los libros, poder en los hierros.`,
    photo: "/images/foto2.jpeg",
  },
  {
    chapter: "III",
    title: "Un Nuevo Cap\u00EDtulo",
    text: `Y así, como en toda gran historia, llegó un día especial — el día en que el mundo celebra que ella existe.\n\nPorque las mejores historias no están solo en los libros. Algunas se viven, se sienten, y se escriben con cada año que pasa.\n\nEsta es una de esas historias. Y hoy comienza un nuevo capítulo.`,
    photo: "/images/foto3.jpeg",
  },
  {
    chapter: null,
    title: null,
    text: null,
    photo: null,
    isFinal: true,
  },
]

export default function BirthdayBook() {
  const [currentPage, setCurrentPage] = useState(-1) // -1 = cover
  const [isFlipping, setIsFlipping] = useState(false)
  const [flipDirection, setFlipDirection] = useState<"next" | "prev">("next")

  const totalPages = pages.length

  const goToPage = (direction: "next" | "prev") => {
    if (isFlipping) return
    setFlipDirection(direction)
    setIsFlipping(true)

    setTimeout(() => {
      if (direction === "next" && currentPage < totalPages - 1) {
        setCurrentPage((p) => p + 1)
      } else if (direction === "prev" && currentPage >= -1) {
        setCurrentPage((p) => p - 1)
      }
      setIsFlipping(false)
    }, 500)
  }

  const canGoNext = currentPage < totalPages - 1
  const canGoPrev = currentPage > -1

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4 md:p-8">
      {/* Floating particles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full opacity-20"
            style={{
              width: `${4 + i * 2}px`,
              height: `${4 + i * 2}px`,
              backgroundColor: "oklch(0.65 0.15 55)",
              left: `${15 + i * 14}%`,
              top: `${10 + (i % 3) * 30}%`,
              animation: `float ${3 + i * 0.5}s ease-in-out infinite alternate`,
              animationDelay: `${i * 0.3}s`,
            }}
          />
        ))}
      </div>

      {/* Book container */}
      <div className="relative w-full max-w-lg">
        {/* Book shadow */}
        <div className="absolute -bottom-4 left-4 right-4 h-8 bg-foreground/10 rounded-[50%] blur-xl" />

        {/* Book spine effect */}
        <div className="absolute left-0 top-0 bottom-0 w-3 md:w-4 bg-primary rounded-l-md z-10 shadow-inner">
          <div className="absolute inset-0 opacity-30"
            style={{
              background: "repeating-linear-gradient(180deg, transparent, transparent 8px, oklch(0.3 0.04 50 / 0.3) 8px, oklch(0.3 0.04 50 / 0.3) 9px)"
            }}
          />
        </div>

        {/* Main book page */}
        <div
          className={`relative ml-3 md:ml-4 rounded-r-md overflow-hidden shadow-2xl transition-transform duration-500 ease-in-out ${isFlipping
            ? flipDirection === "next"
              ? "animate-page-flip-next"
              : "animate-page-flip-prev"
            : ""
            }`}
          style={{
            background: "linear-gradient(135deg, oklch(0.94 0.03 80), oklch(0.90 0.02 75), oklch(0.92 0.03 78))",
            minHeight: "580px",
          }}
        >
          {/* Page texture overlay */}
          <div
            className="absolute inset-0 pointer-events-none opacity-40"
            style={{
              backgroundImage: `
                radial-gradient(ellipse at 20% 50%, oklch(0.85 0.04 65 / 0.3), transparent 50%),
                radial-gradient(ellipse at 80% 20%, oklch(0.88 0.03 70 / 0.2), transparent 40%),
                radial-gradient(ellipse at 50% 80%, oklch(0.82 0.04 60 / 0.2), transparent 45%)
              `,
            }}
          />

          {/* Page edge lines */}
          <div className="absolute right-0 top-4 bottom-4 w-px bg-border/50" />
          <div className="absolute right-1 top-6 bottom-6 w-px bg-border/30" />
          <div className="absolute right-2 top-8 bottom-8 w-px bg-border/20" />

          {/* Content */}
          <div className="relative z-10 p-6 md:p-10 flex flex-col min-h-[580px]">
            {currentPage === -1 ? (
              <CoverPage />
            ) : (
              <StoryPage page={pages[currentPage]} pageNumber={currentPage + 1} totalPages={totalPages} />
            )}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6 px-4">
          <button
            onClick={() => goToPage("prev")}
            disabled={!canGoPrev || isFlipping}
            className="flex items-center gap-1 text-sm font-sans text-muted-foreground hover:text-foreground disabled:opacity-0 transition-all duration-300 cursor-pointer disabled:cursor-default"
            aria-label="P\u00E1gina anterior"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Anterior</span>
          </button>

          {/* Page dots */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                if (currentPage !== -1 && !isFlipping) {
                  setFlipDirection("prev")
                  setIsFlipping(true)
                  setTimeout(() => {
                    setCurrentPage(-1)
                    setIsFlipping(false)
                  }, 500)
                }
              }}
              className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${currentPage === -1 ? "bg-primary scale-125" : "bg-border hover:bg-muted-foreground"
                }`}
              aria-label="Portada"
            />
            {pages.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  if (currentPage !== i && !isFlipping) {
                    setFlipDirection(i > currentPage ? "next" : "prev")
                    setIsFlipping(true)
                    setTimeout(() => {
                      setCurrentPage(i)
                      setIsFlipping(false)
                    }, 500)
                  }
                }}
                className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${currentPage === i ? "bg-primary scale-125" : "bg-border hover:bg-muted-foreground"
                  }`}
                aria-label={`P\u00E1gina ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={() => goToPage("next")}
            disabled={!canGoNext || isFlipping}
            className="flex items-center gap-1 text-sm font-sans text-muted-foreground hover:text-foreground disabled:opacity-0 transition-all duration-300 cursor-pointer disabled:cursor-default"
            aria-label="P\u00E1gina siguiente"
          >
            <span className="hidden sm:inline">Siguiente</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes float {
          from { transform: translateY(0px) rotate(0deg); }
          to { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes page-flip-next {
          0% { transform: perspective(1200px) rotateY(0deg); }
          50% { transform: perspective(1200px) rotateY(-5deg); }
          100% { transform: perspective(1200px) rotateY(0deg); }
        }
        @keyframes page-flip-prev {
          0% { transform: perspective(1200px) rotateY(0deg); }
          50% { transform: perspective(1200px) rotateY(5deg); }
          100% { transform: perspective(1200px) rotateY(0deg); }
        }
        .animate-page-flip-next {
          animation: page-flip-next 0.5s ease-in-out;
          transform-origin: left center;
        }
        .animate-page-flip-prev {
          animation: page-flip-prev 0.5s ease-in-out;
          transform-origin: left center;
        }
      `}</style>
    </div>
  )
}

function CoverPage() {
  return (
    <div className="flex flex-col items-center justify-center flex-1 text-center">
      {/* Decorative top ornament */}
      <div className="flex items-center gap-3 mb-8">
        <div className="h-px w-12 bg-primary/40" />
        <BookOpen className="w-6 h-6 text-primary/60" />
        <div className="h-px w-12 bg-primary/40" />
      </div>

      {/* Title */}
      <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground font-sans mb-4">
        Una historia escrita para
      </p>

      <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-2 text-balance leading-tight">
        Pamela
      </h1>

      <div className="w-24 h-0.5 bg-accent/60 mx-auto my-6 rounded-full" />

      <p className="text-sm text-muted-foreground font-sans italic max-w-xs leading-relaxed">
        {'"'}De libros, fuerza y sueños{'"'}
      </p>

      <p className="text-xs text-muted-foreground/60 font-sans mt-auto pt-12">
        Toca &ldquo;Siguiente&rdquo; para comenzar a leer
      </p>
    </div>
  )
}

function StoryPage({
  page,
  pageNumber,
  totalPages,
}: {
  page: (typeof pages)[number]
  pageNumber: number
  totalPages: number
}) {
  if (page.isFinal) {
    return (
      <div className="flex flex-col items-center justify-center flex-1 text-center">
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="h-px w-10 bg-accent/40" />
          <svg className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <div className="h-px w-10 bg-accent/40" />
        </div>

        <h3 className="text-4xl md:text-5xl font-serif font-bold text-primary leading-tight">
          {"Feliz Cumplea\u00F1os"}
        </h3>
        <h3 className="text-5xl md:text-6xl font-serif font-bold text-accent mt-2 mb-8">
          {"Pame!"}
        </h3>

        <div className="w-20 h-0.5 bg-border/50 mx-auto mb-8 rounded-full" />

        <p className="text-sm md:text-base font-sans text-foreground/80 leading-relaxed max-w-xs italic">
          Que este nuevo cap&iacute;tulo de tu vida est&eacute; lleno de las mejores historias, los amores m&aacute;s bonitos y toda la fuerza del mundo. {"💛"}
        </p>

        <div className="flex items-center justify-center gap-2 mt-10">
          <div className="h-px w-6 bg-primary/30" />
          <BookOpen className="w-4 h-4 text-primary/40" />
          <div className="h-px w-6 bg-primary/30" />
        </div>

        {/* Author + Page number */}
        <div className="text-center mt-auto pt-6">
          <p className="text-xs text-muted-foreground/70 font-sans italic mb-1">
            Autor: Isaac Guadamuz
          </p>
          <p className="text-xs text-muted-foreground/50 font-sans">
            {pageNumber} / {totalPages}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col flex-1">
      {/* Chapter header */}
      <div className="text-center mb-6">
        <p className="text-xs tracking-[0.25em] uppercase text-muted-foreground font-sans mb-1">
          Cap&iacute;tulo {page.chapter}
        </p>
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground text-balance">
          {page.title}
        </h2>
        <div className="flex items-center justify-center gap-2 mt-3">
          <div className="h-px w-8 bg-primary/30" />
          <div className="w-1.5 h-1.5 rounded-full bg-accent/50" />
          <div className="h-px w-8 bg-primary/30" />
        </div>
      </div>

      {/* Photo */}
      {page.photo && (
        <div className="w-full aspect-[4/3] rounded-md overflow-hidden mb-6 shadow-md border border-border/30">
          <img
            src={page.photo}
            alt={`Foto del cap\u00EDtulo ${page.chapter}`}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Story text */}
      <div className="flex-1">
        {page.text?.split("\n\n").map((paragraph, i) => (
          <p
            key={i}
            className="text-sm md:text-base font-sans text-foreground/85 leading-relaxed mb-4 first-letter:text-lg first-letter:font-serif first-letter:font-bold first-letter:text-primary"
          >
            {paragraph}
          </p>
        ))}
      </div>

      {/* Page number */}
      <div className="text-center mt-auto pt-6">
        <p className="text-xs text-muted-foreground/50 font-sans">
          {pageNumber} / {totalPages}
        </p>
      </div>
    </div>
  )
}
