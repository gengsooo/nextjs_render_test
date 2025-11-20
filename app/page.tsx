'use client'

import { useState, useEffect, useLayoutEffect, useRef } from 'react'

const App = () => {
  const [items, setItems] = useState(['Item 1'])
  const [showList, setShowList] = useState(true)

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">렌더링 과정 데모</h1>
      <button 
        onClick={() => setShowList(!showList)}
        className="bg-blue-500 text-white px-4 py-2 rounded mr-4 mb-4"
      >
        {showList ? '리스트 숨기기' : '리스트 보기'}
      </button>
      {showList && <ItemList items={items} />}
      <button 
        onClick={() => setItems([...items, `Item ${items.length + 1}`])}
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        아이템 추가
      </button>
    </div>
  )
}

const ItemList = ({ items }: { items: string[] }) => {
  const listRef = useRef<HTMLUListElement>(null)

  // 마운트
  useEffect(() => {
    console.log('=== ItemList 마운트 ===')
    console.log('1. React: Virtual DOM 생성')
    console.log('2. React: Real DOM에 추가')

    // 언마운트
    return () => {
      console.log('=== ItemList 언마운트 ===')
      console.log('1. React: 클린업 실행')
      console.log('2. React: DOM 노드 제거')
      console.log('3. 브라우저: 리플로우 발생')
      console.log('4. 브라우저: 리페인트 발생')
    }
  }, [])

  // 업데이트
  useEffect(() => {
    if (items.length > 1) {
      console.log('=== ItemList 업데이트 ===')
      console.log(`아이템 수: ${items.length}`)
      console.log('1. React: Virtual DOM 비교')
      console.log('2. React: 변경된 부분만 Real DOM 업데이트')
      console.log('3. 브라우저: 증분 리플로우 (새 아이템만)')
      console.log('4. 브라우저: 증분 리페인트')
    }
  }, [items])

  return (
    <ul ref={listRef} className="item-list mb-4 space-y-2">
      {items.map((item, index) => (
        <Item key={index} text={item} />
      ))}
    </ul>
  )
}

const Item = ({ text }: { text: string }) => {
  const itemRef = useRef<HTMLLIElement>(null)

  useEffect(() => {
    console.log(`   Item "${text}" 마운트`)

    // 애니메이션 효과
    if (itemRef.current) {
      itemRef.current.style.opacity = '0'
      requestAnimationFrame(() => {
        if (itemRef.current) {
          itemRef.current.style.transition = 'opacity 0.3s'
          itemRef.current.style.opacity = '1'
        }
      })
    }

    return () => {
      console.log(`   Item "${text}" 언마운트`)
    }
  }, [text])

  return (
    <li ref={itemRef} className="bg-gray-100 p-3 rounded">
      {text}
    </li>
  )
}

export default App
