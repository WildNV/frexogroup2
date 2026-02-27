import os
import glob
from pypdf import PdfReader
from pptx import Presentation

def extract_pdf(filepath):
    print(f"\n--- Extracting PDF: {filepath} ---")
    try:
        reader = PdfReader(filepath)
        text = ""
        for i, page in enumerate(reader.pages):
            page_text = page.extract_text()
            if page_text:
                text += f"\n[Page {i+1}]\n{page_text}"
        print(text[:1500] + "\n... [truncated]" if len(text) > 1500 else text)
    except Exception as e:
        print(f"Error reading PDF {filepath}: {e}")

def extract_pptx(filepath):
    print(f"\n--- Extracting PPTX: {filepath} ---")
    try:
        prs = Presentation(filepath)
        text = ""
        for i, slide in enumerate(prs.slides):
            text += f"\n[Slide {i+1}]\n"
            for shape in slide.shapes:
                if hasattr(shape, "text"):
                    text += shape.text + "\n"
        print(text[:1500] + "\n... [truncated]" if len(text) > 1500 else text)
    except Exception as e:
        print(f"Error reading PPTX {filepath}: {e}")

# Known files:
# PPT Bellissima DMS Presentation Anders 030221 (1).pdf
# PPT Capacidad productiva Plasticos (1).pptx
# PPT prepensa digital 2025 (1).pdf

for file in glob.glob("*.pdf"):
    extract_pdf(file)

for file in glob.glob("*.pptx"):
    extract_pptx(file)
