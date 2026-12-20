
import { HttpTypes } from "@medusajs/types"
import Image from "next/image"

type ImageGalleryProps = {
  images: HttpTypes.StoreProductImage[]
}

const ImageGallery = ({ images }: ImageGalleryProps) => {
  if (!images?.length) {
    return (
      <div className="flex aspect-[4/5] w-full items-center justify-center rounded-sm bg-[#f3f1ec]">
        <p className="text-sm text-[#99948a]">No product images available</p>
      </div>
    )
  }

  return (
    <div className="relative w-full">
      <div className="grid grid-cols-1 gap-4 small:gap-5">
        {images.map((image, index) => (
          <div
            key={image.id}
            id={image.id}
            className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-[#f3f1ec]"
          >
            {!!image.url && (
              <Image
                src={image.url}
                priority={index <= 2}
                className="object-cover transition-transform duration-700 hover:scale-[1.02]"
                alt={`Product image ${index + 1}`}
                fill
                sizes="(max-width: 576px) 100vw, (max-width: 992px) 60vw, 800px"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default ImageGallery
