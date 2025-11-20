import Link from 'next/link'
import { Home, Rocket, Users, Target } from 'lucide-react'

export default function About() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-16">
        {/* Navigation */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline mb-8"
        >
          <Home className="w-5 h-5" />
          홈으로 돌아가기
        </Link>

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6 text-gray-900 dark:text-white">
            About This Project
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Next.js 14의 최신 기능들을 활용한 예시 프로젝트입니다
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
          <InfoCard
            icon={<Rocket className="w-10 h-10 text-blue-500" />}
            title="최신 기술 스택"
            items={[
              'Next.js 14 App Router',
              'TypeScript 5.4',
              'Tailwind CSS 3.4',
              'React 18',
            ]}
          />
          <InfoCard
            icon={<Target className="w-10 h-10 text-purple-500" />}
            title="주요 기능"
            items={[
              'Server Components',
              'Client Components',
              'Dynamic Routing',
              'API Routes',
            ]}
          />
        </div>

        {/* Tech Stack */}
        <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-100 dark:border-gray-700">
          <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white flex items-center gap-3">
            <Users className="w-8 h-8 text-green-500" />
            프로젝트 구조
          </h2>
          <div className="space-y-4 text-gray-700 dark:text-gray-300">
            <div className="flex items-start gap-3">
              <span className="text-blue-600 dark:text-blue-400 font-mono font-bold">app/</span>
              <span>- App Router 디렉토리 (페이지 및 레이아웃)</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-blue-600 dark:text-blue-400 font-mono font-bold">components/</span>
              <span>- 재사용 가능한 React 컴포넌트</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-blue-600 dark:text-blue-400 font-mono font-bold">public/</span>
              <span>- 정적 파일 (이미지, 폰트 등)</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-blue-600 dark:text-blue-400 font-mono font-bold">styles/</span>
              <span>- 글로벌 스타일 및 Tailwind 설정</span>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 p-8 rounded-2xl shadow-2xl">
            <h3 className="text-2xl font-bold text-white mb-4">
              시작할 준비가 되셨나요?
            </h3>
            <p className="text-blue-100 mb-6">
              npm install 후 npm run dev로 개발 서버를 시작하세요
            </p>
            <code className="bg-black bg-opacity-30 text-white px-4 py-2 rounded font-mono text-sm">
              npm run dev
            </code>
          </div>
        </div>
      </div>
    </main>
  )
}

function InfoCard({ icon, title, items }: { icon: React.ReactNode; title: string; items: string[] }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
      <div className="flex items-center gap-3 mb-4">
        {icon}
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h3>
      </div>
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li key={index} className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
