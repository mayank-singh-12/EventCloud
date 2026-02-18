'use client' // Error boundaries must be Client Components

export default function GlobalError({
  error,
  reset,
}: {
  error: Error
  reset: () => void
}) {
  console.log(error)
  return (
    // global-error must include html and body tags
    <html>
      <body>
        <h2>Global Error !!!!</h2>
        <button onClick={() => reset()}>Try again</button>
      </body>
    </html>
  )
}