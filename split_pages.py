import os
import re

base_dir = r"C:\Users\Pc\OneDrive\Desktop\SAMÜ Yazılım Site\Modern-Site-Design\src\data"
pages_path = os.path.join(base_dir, "pages.ts")

with open(pages_path, "r", encoding="utf-8") as f:
    content = f.read()

# Extract the interfaces
types_match = re.search(r'(export interface PageData.*?)\n\s*const pages:', content, re.DOTALL)
types_str = types_match.group(1).strip() if types_match else ""

if not types_str:
    print("Could not find types")
    exit(1)

os.makedirs(os.path.join(base_dir, "pages"), exist_ok=True)
with open(os.path.join(base_dir, "types.ts"), "w", encoding="utf-8") as f:
    f.write(types_str + "\n")

# Extract the pages object content
obj_match = re.search(r'const pages: Record<string, PageData> = \{(.*)\};\n*export default pages;', content, re.DOTALL)
if not obj_match:
    print("Could not find pages object")
    exit(1)

obj_content = obj_match.group(1)

# Find all root keys like "category/slug": {
pattern = r'\n?\s*"([a-zA-Z0-9\-]+)/([a-zA-Z0-9\-]+)": \{'
matches = list(re.finditer(pattern, obj_content))

sections = {}

for i in range(len(matches)):
    start = matches[i].start()
    end = matches[i+1].start() if i+1 < len(matches) else len(obj_content)
    
    cat = matches[i].group(1)  # e.g., 'bolum-hakkinda'
    chunk = obj_content[start:end]
    
    if cat not in sections:
        sections[cat] = ""
    sections[cat] += chunk

index_imports = 'import type { PageData } from "./types";\n'
index_exports = 'const pages: Record<string, PageData> = {\n'

for cat, data in sections.items():
    # Convert category to valid identifier, e.g., 'bolum-hakkinda' -> 'bolumHakkinda'
    parts = cat.split('-')
    safe_cat = parts[0] + ''.join(p.capitalize() for p in parts[1:])
    
    cat_file_content = f'import type {{ PageData }} from "../types";\n\nexport const {safe_cat}Pages: Record<string, PageData> = {{{data}\n}};\n'
    with open(os.path.join(base_dir, "pages", f"{cat}.ts"), "w", encoding="utf-8") as f:
        f.write(cat_file_content)
        
    index_imports += f'import {{ {safe_cat}Pages }} from "./pages/{cat}";\n'
    index_exports += f'  ...{safe_cat}Pages,\n'

index_content = index_imports + "\n" + index_exports + "};\n\nexport default pages;\n"

with open(pages_path, "w", encoding="utf-8") as f:
    f.write(index_content)

# We also need to update SubPage.tsx to use styles from the correct types path if it was importing interfaces from pages.ts
# It probably imports `import pages, { PageData } from "@/data/pages";`
# Wait, currently SubPage imports:
# import pages from "@/data/pages";
# import type { Section, Card, TableData } from "@/data/pages";
# I'll let Python fix that as well

subpage_path = r"C:\Users\Pc\OneDrive\Desktop\SAMÜ Yazılım Site\Modern-Site-Design\src\pages\SubPage.tsx"
with open(subpage_path, "r", encoding="utf-8") as f:
    sp_content = f.read()

sp_content = sp_content.replace('import type { Section, Card, TableData } from "@/data/pages";', 'import type { Section, Card, TableData } from "@/data/types";')
with open(subpage_path, "w", encoding="utf-8") as f:
    f.write(sp_content)

print("Splitting completed successfully!")
