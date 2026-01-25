"""
RCompare Website - FastAPI Application
A modern website for the RCompare file comparison tool
"""

from fastapi import FastAPI, Request
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from fastapi.responses import HTMLResponse
from pathlib import Path

app = FastAPI(
    title="RCompare",
    description="Fast & Free File Comparison Tool",
    version="0.1.0"
)

# Setup static files and templates
BASE_DIR = Path(__file__).resolve().parent
app.mount("/static", StaticFiles(directory=BASE_DIR / "static"), name="static")
templates = Jinja2Templates(directory=BASE_DIR / "templates")


@app.get("/", response_class=HTMLResponse)
async def home(request: Request):
    """Homepage with hero section and feature overview"""
    return templates.TemplateResponse("index.html", {"request": request})


@app.get("/about", response_class=HTMLResponse)
async def about(request: Request):
    """About page with project information"""
    return templates.TemplateResponse("about.html", {"request": request})


@app.get("/features", response_class=HTMLResponse)
async def features(request: Request):
    """Detailed features page"""
    return templates.TemplateResponse("features.html", {"request": request})


@app.get("/install", response_class=HTMLResponse)
async def install(request: Request):
    """Installation instructions for all platforms"""
    return templates.TemplateResponse("install.html", {"request": request})


@app.get("/download", response_class=HTMLResponse)
async def download(request: Request):
    """Download page with platform-specific links"""
    return templates.TemplateResponse("download.html", {"request": request})


@app.get("/faq", response_class=HTMLResponse)
async def faq(request: Request):
    """Frequently asked questions"""
    return templates.TemplateResponse("faq.html", {"request": request})


@app.get("/security", response_class=HTMLResponse)
async def security(request: Request):
    """Security and privacy information"""
    return templates.TemplateResponse("security.html", {"request": request})


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
