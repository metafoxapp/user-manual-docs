export const metadata = { title: 'phpFox User Manual' }

export default function RedirectLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
