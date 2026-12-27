from pathlib import Path
from fastapi import FastAPI, Request
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates

app = FastAPI()

BASE_DIR = Path(__file__).resolve().parent

templates = Jinja2Templates(directory=BASE_DIR / "templates")

app.mount("/static", StaticFiles(directory=BASE_DIR / "static"), name="static")

app.mount("/imgs", StaticFiles(directory=BASE_DIR / "imgs"), name="imgs")

app.mount("/Sounds", StaticFiles(directory=BASE_DIR / "Sounds"), name="Sounds")


@app.get("/")
async def home(request: Request):
    return templates.TemplateResponse(request=request, name="index.html", context={})


@app.get("/Pomodoro")
async def pomodoro(request: Request):
    return templates.TemplateResponse(request=request, name="pomodoro.html", context={})


@app.get("/About")
async def about(request: Request):
    return templates.TemplateResponse(request=request, name="about.html", context={})


@app.get("/{full_path:path}")
async def not_found(request: Request, full_path: str):
    return templates.TemplateResponse(
        request=request, name="404.html", context={}, status_code=404
    )
