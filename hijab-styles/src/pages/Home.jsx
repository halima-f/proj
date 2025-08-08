import { useEffect, useState } from 'react'
import StyleCard from '../components/StyleCard'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../firebase'

export default function Home() {
  const [styles, setStyles] = useState([])

  useEffect(() => {
    const fetchStyles = async () => {
      const querySnapshot = await getDocs(collection(db, 'styles'))
      setStyles(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })))
    }
    fetchStyles()
  }, [])

  return (
    <div className="py-8">
      <h1 className="text-3xl font-light mb-8 text-center">HIJAB STYLES</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {styles.map((style) => (
          <StyleCard key={style.id} style={style} />
        ))}
      </div>
    </div>
  )
}