# from fastapi import FastAPI
# from fastapi.middleware.cors import CORSMiddleware

# app = FastAPI()

# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# from app.routes import auth

# @app.get("/")
# def home():
#     return {"status": "FinChat backend running 🚀"}

# app.include_router(auth.router, prefix="/auth")






# from fastapi import FastAPI
# from fastapi.middleware.cors import CORSMiddleware
# from app.routes import auth

# app = FastAPI()

# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# @app.get("/")
# def home():
#     return {"status": "FinChat backend running 🚀"}

# app.include_router(auth.router, prefix="/auth")







# from fastapi import FastAPI, WebSocket, WebSocketDisconnect

# app = FastAPI()

# clients = set()

# @app.websocket("/ws")
# async def websocket_endpoint(websocket: WebSocket):
#     await websocket.accept()
#     clients.add(websocket)
#     print("Client connected:", len(clients))

#     try:
#         while True:
#             data = await websocket.receive_text()
#             print("Received:", data)

#             for client in clients:
#                 if client != websocket:
#                     await client.send_text(data)

#     except WebSocketDisconnect:
#         clients.remove(websocket)
#         print("Client disconnected:", len(clients))




from fastapi import FastAPI, WebSocket, WebSocketDisconnect

app = FastAPI()

clients = set()

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    clients.add(websocket)

    try:
        while True:
            data = await websocket.receive_text()

            # ✅ SAME DATA FORWARD (NO CHANGE)
            for client in clients:
                if client != websocket:
                    await client.send_text(data)

    except WebSocketDisconnect:
        clients.remove(websocket)