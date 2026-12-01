from PIL import Image,ImageOps,UnidentifiedImageError
import io
def load_image(data:bytes) -> Image.Image:
    try:
        image = Image.open(io.BytesIO(data))

        image = ImageOps.exif_transpose(image)

        image = image.convert("RGB")
    except UnidentifiedImageError:

        raise ValueError("not a readable image")

    return image