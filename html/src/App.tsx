import { useState, useRef } from 'react'
import { toPng } from 'html-to-image'
import QRCode from 'qrcode'
import ShareImg from './ShareImg'

function App() {
  const [shareImgUrl, setShareImgUrl] = useState<string>('')
  const [imgUrl, setImgUrl] = useState<string>('')
  const [isDownloading, setIsDownloading] = useState(false)
  const domRef = useRef<HTMLDivElement>(null)

  // 示例数据
  const skillHeaderImg = 'https://gips2.baidu.com/it/u=195724436,3554684702&fm=3028&app=3028&f=JPEG&fmt=auto?w=1280&h=960'
  const skillName = 'AI 智能助手技能测试 - 这是一个很长的技能名称用来测试文本截断效果'
  const shareUrl = 'https://example.com/skill/test-skill-key'

  // 生成二维码
  const generateQRCode = async () => {
    const url = await QRCode.toDataURL(shareUrl)
    setShareImgUrl(url)
  }

  // 图片加载完成
  const onImageLoaded = async () => {
    if (domRef.current && shareImgUrl) {
      try {
        // 预热渲染，确保图片可以正常转成图片
        await toPng(domRef.current)
        console.log('图片预热完成')
      } catch (err) {
        console.error('预热失败:', err)
      }
    }
  }

  // 下载图片
  const onDownload = async () => {
    if (!domRef.current) return

    setIsDownloading(true)
    try {
      const dataUrl = await toPng(domRef.current, {
        canvasWidth: domRef.current.offsetWidth * 2,
        canvasHeight: domRef.current.offsetHeight * 2,
        cacheBust: true,
        quality: 1,
      })

      if (dataUrl) {
        // 下载图片
        const link = document.createElement('a')
        link.download = `skill-share-${Date.now()}.png`
        link.href = dataUrl
        link.click()
        console.log('图片下载成功')
      }
    } catch (err) {
      console.error('生成图片失败:', err)
      alert('生成图片失败，请查看控制台')
    } finally {
      setIsDownloading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4 gap-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">HTML to Image 测试页面</h1>
        <p className="text-gray-600">测试 html-to-image 库的 DOM 转图片功能</p>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden max-w-md w-full">
        <ShareImg
          domRef={domRef}
          shareImgUrl={shareImgUrl}
          onImageLoaded={onImageLoaded}
          skillHeaderImg={skillHeaderImg}
          skillName={skillName}
          shareUrl={shareUrl}
        />
      </div>

      <div className="flex gap-4">
        <button
          onClick={generateQRCode}
          className="px-6 py-2.5 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={!!shareImgUrl}
        >
          {shareImgUrl ? '二维码已生成' : '生成二维码'}
        </button>
        <button
          onClick={onDownload}
          disabled={!shareImgUrl || isDownloading}
          className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {isDownloading ? '生成中...' : '下载图片'}
        </button>
      </div>

      <div className="text-sm text-gray-500 text-center max-w-md">
        <p>操作步骤：</p>
        <ol className="list-decimal list-inside text-left mt-2 space-y-1">
          <li>点击"生成二维码"按钮</li>
          <li>等待二维码图片加载完成</li>
          <li>点击"下载图片"按钮测试转图片功能</li>
        </ol>
      </div>
    </div>
  )
}

export default App
