import { Link } from 'react-router-dom'

export default function StyleCard({ style }) {
  return (
    <div className="group border border-gray-200 hover:border-black transition">
      <div className="aspect-square overflow-hidden">
        <img
          src={style.imageURL}
          alt={style.name}
          className="w-full h-full object-cover group-hover:scale-105 transition"
        />
      </div>
      <div className="p-4">
        <h3 className="font-medium mb-1">{style.name}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{style.description}</p>
        <div className="flex justify-between items-center">
          <div className="text-xs tracking-wide">★★★★☆</div>
          <Link 
            to={`/styles/${style.id}`}
            className="text-xs underline hover:no-underline"
          >
            VIEW DETAILS
          </Link>
        </div>
      </div>
    </div>
  )
}