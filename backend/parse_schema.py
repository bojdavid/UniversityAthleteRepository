import re
import os
import json

with open("schema.ts", "r") as f:
    content = f.read()

# We need to split the file by the FILE: markers
# Example: // FILE: src/common/entities/base.entity.ts

blocks = re.split(r'// FILE: (src/[^\n]+)', content)

# blocks[0] is the top of the file before the first FILE: marker (contains imports and enums)
top_block = blocks[0]

files = {}
for i in range(1, len(blocks), 2):
    filepath = blocks[i].strip()
    filecontent = blocks[i+1]
    
    # Extract just the code for this file
    # We want to keep the comment block that contains the FILE: marker, but we already consumed it.
    # Actually, the requirement says "Preserve all comments... exactly as they appear."
    # Let's reconstruct the file string including the split marker.
    full_content = f"// FILE: {filepath}" + filecontent
    
    folder = os.path.dirname(filepath)
    if folder not in files:
        files[folder] = []
    
    files[folder].append({
        "path": filepath,
        "content": full_content
    })

print(json.dumps({
    "top_block": top_block[:500] + "...", # just print a preview
    "folders": list(files.keys()),
    "file_counts": {k: len(v) for k, v in files.items()}
}, indent=2))
