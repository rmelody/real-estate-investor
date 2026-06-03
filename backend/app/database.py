from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi import Depends
from app.prisma import prisma
from app.config import settings


@asynccontextmanager
async def lifespan(app: FastAPI):
    await prisma.connect()
    yield
    await prisma.disconnect()


async def get_prisma():
    return prisma


async def init_db():
    await prisma.connect()
