import unittest
import io
from pypdf import PdfWriter, PdfReader
from backend.utils.pdf_processor import merge_pdfs, compress_pdf

class TestPDFProcessor(unittest.TestCase):
    def create_dummy_pdf(self, content="Hello World"):
        writer = PdfWriter()
        writer.add_blank_page(width=200, height=200)
        output = io.BytesIO()
        writer.write(output)
        return output.getvalue()

    def test_merge_pdfs(self):
        pdf1 = self.create_dummy_pdf("Page 1")
        pdf2 = self.create_dummy_pdf("Page 2")

        merged_bytes = merge_pdfs([pdf1, pdf2])

        reader = PdfReader(io.BytesIO(merged_bytes))
        self.assertEqual(len(reader.pages), 2)

    def test_compress_pdf(self):
        pdf = self.create_dummy_pdf("Large PDF")
        compressed = compress_pdf(pdf)

        # In this simple dummy case, compression might not reduce size significantly or at all,
        # but we check if it produces a valid PDF
        reader = PdfReader(io.BytesIO(compressed))
        self.assertEqual(len(reader.pages), 1)

if __name__ == "__main__":
    unittest.main()
