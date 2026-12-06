import { memo } from 'react'

function MenuItemCard({ item, onAdd, isOpen }) {
  return (
    <article className="card menu-card">
      {item.photoUrl ? (
        <img
          className="photo"
          src={item.photoUrl}
          alt={item.name}
          />
      ):(
        <div className="thumb">
          {item.name?.charAt(0).toUpperCase()}
        </div>
      )}
      <p className="tag">{item.category}</p>
      <p className="spice-badge">
        {item.spiceLevel === 0
        ?'🌶️ Not spicy'
         : `${'🌶️'.repeat(item.spiceLevel)} Level ${item.spiceLevel}`}
      </p>
      <h3>{item.name}</h3>
      <p className="muted">{item.description}</p>
      <p className="price">RM {item.price.toFixed(2)}</p>
      <button className="btn" disabled={!item.available ||!isOpen} onClick={() => onAdd(item)}>
        {!isOpen ? 'Shop closed': item.available ? 'Add to cart' : 'Sold out'}
      </button>
    </article>
  )
}
 
export default memo(MenuItemCard) //re-render only when item or onAdd change