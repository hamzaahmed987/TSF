import subprocess
import sys

# Start the server in a new process
proc = subprocess.Popen(
    [sys.executable, "-m", "uvicorn", "src.main:app", "--host", "127.0.0.1", "--port", "8000"],
    cwd=r"C:\Users\Supreme_Traders\Desktop\sir najam project\TSF\tsf-ai",
    stdout=subprocess.PIPE,
    stderr=subprocess.PIPE,
)

# Wait a bit and then check
import time
time.sleep(3)

# Check if process is still running
if proc.poll() is None:
    print(f"Server started with PID {proc.pid}")
    print("Server is running on http://127.0.0.1:8000")
else:
    stdout, stderr = proc.communicate()
    print(f"Server failed to start:")
    print(f"stdout: {stdout.decode()}")
    print(f"stderr: {stderr.decode()}")
