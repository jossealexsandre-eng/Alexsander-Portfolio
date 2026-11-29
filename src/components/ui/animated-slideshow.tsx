"use client"

import * as React from "react"
import { HTMLMotionProps, MotionConfig, motion } from "motion/react"
import { cn } from "@/lib/utils"

interface TextStaggerHoverProps {
  text: string
  index: number
}

interface HoverSliderImageProps {
  index: number
  imageUrl: string
}

interface HoverSliderProps {}

interface HoverSliderContextValue {
  activeSlide: number
  changeSlide: (index: number) => void
}

function splitText(text: string) {
  const words = text.split(" ")
  const characters: string[] = []
  words.forEach((word, wordIndex) => {
    characters.push(...word.split(""))
    if (wordIndex < words.length - 1) {
      characters.push(" ")
    }
  })

  return {
    words,
    characters,
  }
}

const HoverSliderContext = React.createContext<
  HoverSliderContextValue | undefined
>(undefined)

export function useHoverSliderContext() {
  const context = React.useContext(HoverSliderContext)
  if (context === undefined) {
    throw new Error(
      "useHoverSliderContext must be used within a HoverSlider"
    )
  }
  return context
}

export const HoverSlider = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & HoverSliderProps
>(({ children, className, ...props }, ref) => {
  const [activeSlide, setActiveSlide] = React.useState<number>(0)
  const changeSlide = React.useCallback(
    (index: number) => setActiveSlide(index),
    []
  )
  return (
    <HoverSliderContext.Provider value={{ activeSlide, changeSlide }}>
      <div ref={ref} className={className} {...props}>
        {children}
      </div>
    </HoverSliderContext.Provider>
  )
})
HoverSlider.displayName = "HoverSlider"

export const WordStaggerHover = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ children, className, ...props }, ref) => {
  return (
    <span
      ref={ref}
      className={cn("relative inline-block origin-bottom overflow-hidden", className)}
      {...props}
    >
      {children}
    </span>
  )
})
WordStaggerHover.displayName = "WordStaggerHover"

export const TextStaggerHover = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement> & TextStaggerHoverProps
>(({ text, index, className, onMouseEnter, onClick, onFocus, ...props }, ref) => {
  const { activeSlide, changeSlide } = useHoverSliderContext()
  const { characters } = splitText(text)
  const isActive = activeSlide === index

  const handleActivate = () => changeSlide(index)

  return (
    <span
      className={cn(
        "relative inline-block origin-bottom overflow-hidden leading-none",
        className
      )}
      {...props}
      ref={ref}
      onMouseEnter={(e) => {
        handleActivate()
        onMouseEnter?.(e)
      }}
      onClick={(e) => {
        handleActivate()
        onClick?.(e)
      }}
      onFocus={(e) => {
        handleActivate()
        onFocus?.(e)
      }}
    >
      {characters.map((char, charIndex) => {
        const displayChar = char === " " ? "\u00A0" : char
        return (
          <span
            key={`${char}-${charIndex}`}
            className="relative inline-block overflow-hidden"
          >
            <MotionConfig
              transition={{
                delay: charIndex * 0.022,
                duration: 0.32,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            >
              <motion.span
                className="inline-block opacity-25"
                initial={{ y: "0%" }}
                animate={isActive ? { y: "-115%" } : { y: "0%" }}
              >
                {displayChar}
              </motion.span>

              <motion.span
                className="absolute left-0 top-0 inline-block opacity-100"
                initial={{ y: "115%" }}
                animate={isActive ? { y: "0%" } : { y: "115%" }}
              >
                {displayChar}
              </motion.span>
            </MotionConfig>
          </span>
        )
      })}
    </span>
  )
})
TextStaggerHover.displayName = "TextStaggerHover"

export const clipPathVariants = {
  visible: {
    clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
  },
  hidden: {
    clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0px)",
  },
}

export const HoverSliderImageWrap = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "relative grid grid-cols-1 grid-rows-1 overflow-hidden [&>*]:col-start-1 [&>*]:col-end-1 [&>*]:row-start-1 [&>*]:row-end-1 [&>*]:min-h-0 [&>*]:min-w-0 [&>*]:size-full",
        className
      )}
      {...props}
    />
  )
})
HoverSliderImageWrap.displayName = "HoverSliderImageWrap"

export const HoverSliderImage = React.forwardRef<
  HTMLImageElement,
  HTMLMotionProps<"img"> & HoverSliderImageProps
>(({ index, imageUrl, src, className, ...props }, ref) => {
  const { activeSlide } = useHoverSliderContext()
  const isVisible = activeSlide === index
  return (
    <motion.img
      src={src ?? imageUrl}
      className={cn("inline-block align-middle", className)}
      transition={{ ease: [0.33, 1, 0.68, 1], duration: 0.75 }}
      variants={clipPathVariants}
      initial={isVisible ? "visible" : "hidden"}
      animate={isVisible ? "visible" : "hidden"}
      ref={ref}
      {...props}
    />
  )
})
HoverSliderImage.displayName = "HoverSliderImage"
