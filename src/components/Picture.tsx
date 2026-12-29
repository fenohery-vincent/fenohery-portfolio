import { useState, type ReactNode } from 'react'

type Props = { file: string; alt: string; fallback: ReactNode }

// Shows a picture from public/images, or the fallback if the file is missing
function Picture({ file, alt, fallback }: Props) {
  const [failed, setFailed] = useState(false)
  if (failed) return fallback

  return (
    <img
      src={`${import.meta.env.BASE_URL}images/${file}`}
      alt={alt}
      onError={() => setFailed(true)}
    />
  )
}

export default Picture
