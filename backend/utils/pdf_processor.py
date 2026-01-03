import io
from pypdf import PdfWriter, PdfReader
from PIL import Image
import img2pdf

def merge_pdfs(pdf_files: list[bytes]) -> bytes:
    """
    Merges a list of PDF bytes into a single PDF.
    """
    merger = PdfWriter()
    for pdf_bytes in pdf_files:
        pdf_reader = PdfReader(io.BytesIO(pdf_bytes))
        merger.append(pdf_reader)

    output_stream = io.BytesIO()
    merger.write(output_stream)
    return output_stream.getvalue()

def compress_pdf(pdf_bytes: bytes, quality: str = "medium") -> bytes:
    """
    Compress PDF.
    Note: Real PDF compression is complex. pypdf has limited compression.
    A common trick is to convert pages to images and back to PDF with lower quality,
    but that loses text selectability.

    For this implementation, we will use pypdf's compress_content_streams
    and also offer a 'remove_images' option if needed, but 'quality' levels
    usually imply re-encoding images.

    Here we will use pypdf's lossless compression + metadata removal.
    """
    reader = PdfReader(io.BytesIO(pdf_bytes))
    writer = PdfWriter()

    for page in reader.pages:
        page.compress_content_streams()
        writer.add_page(page)

    # Metadata removal
    writer.add_metadata({})

    output_stream = io.BytesIO()
    writer.write(output_stream)
    return output_stream.getvalue()
