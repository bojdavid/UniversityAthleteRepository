import re
import os
import sys
import json

folder_to_process = sys.argv[1] if len(sys.argv) > 1 else None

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
            files[current_file] = current_content
        current_file = line.strip().split("// FILE: ")[1]
        current_content = [line]
    elif not in_imports:
        current_content.append(line)
    else:
        imports_lines.append(line)

if current_file:
    files[current_file] = current_content

# Build map of exports
exports_map = {}
for filepath, content in files.items():
    for line in content:
        match = re.match(r'^export\s+(?:abstract\s+)?(?:class|enum)\s+(\w+)', line)
        if match:
            exports_map[match.group(1)] = filepath
        # Also handle const exports if any
        match_const = re.match(r'^export\s+const\s+(\w+)', line)
        if match_const:
            exports_map[match_const.group(1)] = filepath
            
# Also check for typeorm imports
typeorm_imports_str = "".join(imports_lines)
# Find what typeorm things are imported:
typeorm_match = re.search(r'import\s+\{([^}]+)\}\s+from\s+[\'"]typeorm[\'"]', typeorm_imports_str)
typeorm_exports = [x.strip() for x in typeorm_match.group(1).split(',')] if typeorm_match else []

nanoid_match = re.search(r'import\s+\{\s*customAlphabet\s*\}\s+from\s+[\'"]nanoid[\'"]', typeorm_imports_str)
has_nanoid = bool(nanoid_match)

def get_relative_path(from_path, to_path):
    from_dir = os.path.dirname(from_path)
    # Remove .ts extension
    to_path_no_ext = to_path[:-3]
    rel = os.path.relpath(to_path_no_ext, from_dir)
    if not rel.startswith('.'):
        rel = './' + rel
    return rel

processed_files = {}

for filepath, content in files.items():
    content_str = "".join(content)
    
    # Determine which typeorm imports are used
    used_typeorm = []
    for t_imp in typeorm_exports:
        if re.search(r'\b' + t_imp + r'\b', content_str):
            used_typeorm.append(t_imp)
            
    # Determine which internal exports are used
    used_internal = {} # path -> list of exports
    for exp_name, exp_path in exports_map.items():
        if exp_path != filepath:
            # check if used (word boundary)
            if re.search(r'\b' + exp_name + r'\b', content_str):
                if exp_path not in used_internal:
                    used_internal[exp_path] = []
                used_internal[exp_path].append(exp_name)
                
    # Build final content
    final_content = ""
    
    # Add TypeORM imports
    if used_typeorm:
        # Format neatly
        final_content += f"import {{ {', '.join(used_typeorm)} }} from 'typeorm';\n"
        
    if has_nanoid and 'customAlphabet' in content_str:
        final_content += "import { customAlphabet } from 'nanoid';\n"
        
    # Add internal imports
    for path, exps in used_internal.items():
        rel_path = get_relative_path(filepath, path)
        final_content += f"import {{ {', '.join(exps)} }} from '{rel_path}';\n"
        
    if used_typeorm or used_internal or (has_nanoid and 'customAlphabet' in content_str):
        final_content += "\n"
        
    final_content += content_str
    processed_files[filepath] = final_content

folders = {}
for filepath in processed_files.keys():
    folder = os.path.dirname(filepath)
    if folder not in folders:
        folders[folder] = []
    folders[folder].append(filepath)

if folder_to_process:
    if folder_to_process in folders:
        os.makedirs(folder_to_process, exist_ok=True)
        created_files = []
        for fp in folders[folder_to_process]:
            with open(fp, "w") as f:
                f.write(processed_files[fp])
            created_files.append(fp)
            
        print(json.dumps({"status": "success", "folder": folder_to_process, "files": created_files}))
    else:
        print(json.dumps({"status": "error", "message": f"Folder {folder_to_process} not found."}))
else:
    # Just list the folders in order of appearance
    ordered_folders = []
    for filepath in processed_files.keys():
        folder = os.path.dirname(filepath)
        if folder not in ordered_folders:
            ordered_folders.append(folder)
    print(json.dumps({"folders": ordered_folders}))
