import Paragraph from "./Paragraf"
import Heading from "./Heading"
const ProductCard = ({ image, title, description }) => {
  return (
    <div className="card bg-base-100 w-80 shadow-sm rounded-2xl hover:shadow-md transition-shadow duration-300">
      <figure className="pt-6">
        <img
          src={image}
          alt={title}
          className="w-full h-auto object-contain"
        />
      </figure>
      <div className="card-body items-center text-center ">
        <Heading className="card-title text-lg font-bold">{title}</Heading>
        <Paragraph className="font-normal">{description}</Paragraph>
      </div>
    </div>
  )
}

export default ProductCard
