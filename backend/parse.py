import re
import os
import json

with open("schema.ts", "r") as f:
    lines = f.readlines()

files = {}
current_file = None
current_content = []

imports_lines = []
in_imports = True

for line in lines:
    if line.startswith("// FILE: "):
        in_imports = False
        if current_file:
            files[current_file] = "".join(current_content)
        current_file = line.strip().split("// FILE: ")[1]
        current_content = []
    
    if not in_imports:
        current_content.append(line)
    else:
        imports_lines.append(line)

if current_file:
    files[current_file] = "".join(current_content)

print(json.dumps(list(files.keys())))
