import { useParams } from 'react-router-dom'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../firebase'
import ReviewForm from '../components/ReviewForm'
import ReviewList from '../components/ReviewList'

export default function StyleDetail() {
  const { id } = useParams()
  const [style, setStyle] = useState(null)

  useEffect(() => {
    const fetchStyle = async () => {
      const docSnap = await getDoc(doc(db, 'styles', id))
      if (docSnap.exists()) setStyle(docSnap.data())
    }
    fetchStyle()
  }, [id])

  if (!style) return <div className="py-20 text-center">Loading...</div>

  return (
    <div className="py-8 max-w-4xl mx-auto">
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <img src={style.imageURL} alt={style.name} className="w-full" />
        </div>
        <div>
          <h1 className="text-2xl font-light mb-2">{style.name}</h1>
          <p className="text-gray-600 mb-6">{style.description}</p>
          
          <div className="border-t border-gray-200 pt-6">
            <ReviewForm onSubmit={(review) => console.log(review)} />
            <ReviewList reviews={style.reviews || []} />
          </div>
        </div>
      </div>
    </div>
  )
}