import { cn } from '@/lib/utils'

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 82.021 98.206"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <g transform="translate(-3158.493 587.041)">
        <path
          d="M54.449,113.161c.452-1.863,1.838-8.017,2.332-9.868,3.69-13.83,7.487-27.632,11.026-41.5.841-3.3,2.193-4.611,5.767-4.612,11.678,0,22.2-.045,34.015-.045,4.645,0,5.087.679,4.254,5.427-3.579,20.4-19.4,34.171-40.1,34.76a7.9,7.9,0,0,0-6.179,2.732c-2.889,3.317-10.63,13.475-11.116,13.105"
          transform="translate(3128.331 -602.007)"
          fill="#09395b"
        />
        <path
          d="M87.17,57.3c-5.674,0-11.348-.016-17.021.009-1.883.008-3.345-.385-2.594-2.721,2.8-8.724,6.786-16.5,16.364-19.548,6.211-1.977,11.186-.624,15.252,4.354A40.7,40.7,0,0,1,106.2,53.142c.939,2.97.3,4.232-3.124,4.208-5.5-.038-10.606-.05-15.911-.05"
          transform="translate(3132.881 -610.106)"
          fill="#40b93c"
        />
        <path
          d="M95.54,30.109a39.091,39.091,0,0,0-4.676-1.895c-.214-.083-.446-.165-.7-.242a39.158,39.158,0,0,0-18.643-1.466C55.889,29.355,44.79,38.081,39.309,52.9c-4.543,12.288-3.544,23.972,2.678,34.666a41.031,41.031,0,0,0,7.086,9.528l1.121-4.182c1.526-5.533,3-11.083,4.458-16.634l.506-1.887h-.009c.51-1.952,1.125-4.093,1.783-6.227l-7.583.014c-2.513,0-2.3-1.658-1.923-3.421l1.135-4.547H59.628c.461-1.219.908-2.317,1.316-3.215C67.309,43.013,76.313,31.87,93.41,30.273l-.005-.005c.8-.088,1.326-.128,2.136-.158"
          transform="translate(3122 -613)"
          fill="#51ade5"
          fillRule="evenodd"
        />
      </g>
    </svg>
  )
}

export function Logo({
  className,
  wordClassName,
  showWord = true,
}: {
  className?: string
  wordClassName?: string
  showWord?: boolean
}) {
  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <LogoMark className="h-8 w-auto" />
      {showWord && (
        <span
          className={cn(
            'font-display text-[1.35rem] font-bold lowercase tracking-tight text-white',
            wordClassName,
          )}
        >
          freightquip
        </span>
      )}
    </span>
  )
}
