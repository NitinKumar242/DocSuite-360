from fastapi import APIRouter, UploadFile, File, Form, HTTPException, Response
from typing import List
from backend.utils.pdf_processor import merge_pdfs, compress_pdf

router = APIRouter(prefix="/tools", tags=["tools"])

@router.post("/merge")
async def merge_files(files: List[UploadFile] = File(...)):
    if len(files) < 2:
        raise HTTPException(status_code=400, detail="At least 2 files are required for merging")

    pdf_bytes_list = []
    for file in files:
        if file.content_type != "application/pdf":
             raise HTTPException(status_code=400, detail=f"File {file.filename} is not a PDF")
        content = await file.read()
        pdf_bytes_list.append(content)

    merged_pdf = merge_pdfs(pdf_bytes_list)

    return Response(content=merged_pdf, media_type="application/pdf", headers={"Content-Disposition": "attachment; filename=merged.pdf"})

@router.post("/compress")
async def compress_file(file: UploadFile = File(...)):
    if file.content_type != "application/pdf":
        raise HTTPException(status_code=400, detail="File is not a PDF")

    content = await file.read()
    compressed_pdf = compress_pdf(content)

    return Response(content=compressed_pdf, media_type="application/pdf", headers={"Content-Disposition": "attachment; filename=compressed.pdf"})
