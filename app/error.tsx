'use client'
export default function ErrorPage({reset}:{reset:()=>void}){
  return <main className="block"><h1>Zoom Studio</h1>
    <h2>We couldn’t open the collection.</h2>
    <p>Check your connection and try again in a moment.</p>
    <button className="cta" onClick={reset}>Try again</button></main>
}
