import { useEffect, useState } from 'react'
import './ShareImg.css'

interface ShareImgProps {
  skillHeaderImg: string
  shareUrl: string
  domRef: React.RefObject<HTMLDivElement>
  skillName: string
  shareImgUrl: string
  onImageLoaded: () => void
}

export const ShareImg = ({ skillHeaderImg, shareUrl, domRef, skillName, shareImgUrl, onImageLoaded }: ShareImgProps) => {
  const [imgUrl, setImgUrl] = useState<string | null>(null)
  const [logoLoaded, setLogoLoaded] = useState(false)

  useEffect(() => {
    if (skillHeaderImg) {
      const img = new Image()
      img.src = skillHeaderImg
      img.onload = () => {
        setImgUrl(skillHeaderImg)
      }
      img.onerror = () => {
        console.error('Failed to load header image:', skillHeaderImg)
        onImageLoaded?.()
      }
    }
  }, [skillHeaderImg])

  const handleLogoLoad = () => {
    setLogoLoaded(true)
  }

  return (
    <div
      ref={domRef}
      className={`overflow-hidden pb-4 flex flex-col items-center bg-white min-w-full max-w-full ${
        imgUrl ? 'max-h-[70vh] min-h-[60vh]' : 'max-h-[50vh] min-h-[30vh]'
      } transform transition-transform duration-300`}
    >
      {imgUrl ? (
        <div className="relative rounded-t-xl min-h-[16vh] w-full h-[24vh]">
          <img
            src={imgUrl}
            alt={skillName}
            className="w-full h-full object-cover"
            onLoad={() => {
              onImageLoaded?.()
            }}
          />
        </div>
      ) : null}
      <div className="px-8 mt-4 mb-2 flex flex-col items-center text-center w-full">
        <div className="w-[10vh] h-[9vh] relative">
          <div
            className="w-[20vh] h-[20vh] absolute top-[-50%] left-[-50%] transform bg-contain no-repeat bg-top"
            style={{
              backgroundImage: 'url(/lotus_logo_converted.svg)',
            }}
            onLoad={handleLogoLoad}
          />
        </div>
        <p className="text-gray-500 text-[clamp(0.8rem,2vw,1.2rem)] relative top-[-5px] mb-2">
          分享技能
        </p>
        <h1
          className="md:text-2xl sm:text-xl text-[clamp(1rem,2vw,2rem)] sm:font-bold skill-share-gradient-text mb-2 tracking-tight truncate min-w-[89%] max-w-[92%] line-clamp-1 overflow-hidden text-ellipsis"
          style={{ wordBreak: 'break-all' }}
        >
          {skillName}
        </h1>
        {shareImgUrl ? (
          <div className="w-26 h-26 rounded-lg bg-white flex items-center justify-center relative overflow-hidden">
            <img
              src={shareImgUrl}
              alt={shareUrl}
              className="w-full h-full object-contain"
              onLoad={() => onImageLoaded?.()}
            />
          </div>
        ) : null}
        <p className="mt-2 text-gray-400 text-xs tracking-widest font-medium">扫码注册</p>
      </div>
    </div>
  )
}

export default ShareImg
