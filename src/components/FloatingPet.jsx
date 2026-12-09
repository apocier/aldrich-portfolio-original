import luonnotarImage from '../assets/luonnotar.png'

function FloatingPet() {
  return (
    <img
      className="luonnotar-pet"
      src={luonnotarImage}
      alt="Luonnotar, floating beside the page"
      aria-hidden="true"
    />
  )
}

export default FloatingPet
