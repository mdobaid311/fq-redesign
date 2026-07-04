import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

// Register plugins once. SplitText is free as of GSAP 3.13.
gsap.registerPlugin(ScrollTrigger, SplitText)

// Mobile browsers fire resize when the URL bar collapses/expands; a full
// ScrollTrigger refresh mid-scroll is a major source of touch jank.
ScrollTrigger.config({ ignoreMobileResize: true })

export { gsap, ScrollTrigger, SplitText }
