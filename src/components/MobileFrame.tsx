import { ReactNode } from 'react'

interface MobileFrameProps {
  children: ReactNode
}

export default function MobileFrame({ children }: MobileFrameProps) {
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-blue-400 via-blue-500 to-blue-600 flex items-center justify-center p-4">
      <div className="w-full max-w-[390px] bg-white rounded-[2.5rem] shadow-2xl overflow-hidden relative">
        {/* Safe area top */}
        <div className="h-safe-top bg-transparent" />
        
        {/* Main content */}
        <div className="relative">
          {children}
        </div>
        
        {/* Safe area bottom */}
        <div className="h-safe-bottom bg-transparent" />
      </div>
    </div>
  )
}
